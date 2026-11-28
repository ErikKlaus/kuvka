import * as SecureStore from 'expo-secure-store';

import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';
import {
  OAUTH_REDIRECT_URL,
  extractOAuthCode,
  signInWithGoogleOAuth,
  signInWithGoogleToken,
  signOutSession,
} from './authService';
import type { AuthClientLike } from './authService';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('authService', () => {
  it('exchanges the id token for a session and maps a cancelled login to AUTH_CANCELLED', async () => {
    const client: AuthClientLike = {
      auth: {
        getSession: jest.fn(),
        signInWithIdToken: jest.fn().mockResolvedValue({
          data: { user: { id: 'u1', user_metadata: { full_name: 'Sari Putri' } } },
          error: null,
        }),
        signOut: jest.fn().mockResolvedValue({ error: null }),
      },
    };

    const session = await signInWithGoogleToken(client, 'google-id-token');
    expect(session).toEqual({ userId: 'u1', displayName: 'Sari', avatarColor: 'pink' });

    await expect(signInWithGoogleToken(client, null)).rejects.toMatchObject({
      code: 'AUTH_CANCELLED',
    });
  });

  it('menjalankan alur Google OAuth PKCE dan menukar code menjadi sesi', async () => {
    const client: AuthClientLike = {
      auth: {
        getSession: jest.fn(),
        signInWithIdToken: jest.fn(),
        signInWithOAuth: jest.fn().mockResolvedValue({
          data: { url: 'https://accounts.google.com/o/oauth2/auth' },
          error: null,
        }),
        exchangeCodeForSession: jest.fn().mockResolvedValue({
          data: {
            session: { user: { id: 'u2', user_metadata: { full_name: 'Raka Pratama' } } },
          },
          error: null,
        }),
        signOut: jest.fn(),
      },
    };

    const session = await signInWithGoogleOAuth(client, async () => ({
      type: 'success',
      url: `${OAUTH_REDIRECT_URL}?code=pkce-code-123`,
    }));

    expect(extractOAuthCode(`${OAUTH_REDIRECT_URL}?code=pkce-code-123`)).toBe('pkce-code-123');
    expect(session).toEqual({ userId: 'u2', displayName: 'Raka', avatarColor: 'pink' });

    await expect(
      signInWithGoogleOAuth(client, async () => ({ type: 'cancel' })),
    ).rejects.toMatchObject({ code: 'AUTH_CANCELLED' });
  });

  it('signOut clears the secure store key', async () => {
    const client: AuthClientLike = {
      auth: {
        getSession: jest.fn(),
        signInWithIdToken: jest.fn(),
        signOut: jest.fn().mockResolvedValue({ error: null }),
      },
    };

    await signOutSession(client);
    expect(client.auth.signOut).toHaveBeenCalledTimes(1);
    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith(
      SECURE_STORE_KEYS.sessionEncryptionKey,
    );
  });
});

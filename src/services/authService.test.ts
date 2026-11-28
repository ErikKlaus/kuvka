import * as SecureStore from 'expo-secure-store';

import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';
import { signInWithGoogleToken, signOutSession } from './authService';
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

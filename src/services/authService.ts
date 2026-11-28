import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';
import { toAppError } from './appError';
import { encryptedStorage } from './encryptedStorage';

export interface AuthSession {
  readonly userId: string;
  readonly displayName: string;
  readonly avatarColor: string;
}

export interface AuthClientLike {
  readonly auth: {
    readonly getSession: () => Promise<{
      data: { session: { user: { id: string; user_metadata?: Record<string, unknown> } } | null };
      error: unknown;
    }>;
    readonly signInWithIdToken: (params: { provider: 'google'; token: string }) => Promise<{
      data: { user: { id: string; user_metadata?: Record<string, unknown> } | null };
      error: unknown;
    }>;
    readonly signOut: () => Promise<{ error: unknown }>;
  };
}

// Ambil nama depan maksimal 20 karakter dari metadata akun Google. O(1)
function extractFirstName(metadata?: Record<string, unknown>): string {
  const full = typeof metadata?.full_name === 'string' ? metadata.full_name : 'Pemain';
  const first = full.trim().split(/\s+/)[0] ?? 'Pemain';
  return first.slice(0, 20);
}

// Tukar ID token Google menjadi sesi Supabase melalui signInWithIdToken.
export async function signInWithGoogleToken(
  client: AuthClientLike,
  idToken: string | null,
): Promise<AuthSession> {
  if (!idToken) {
    throw toAppError('AUTH_CANCELLED');
  }
  const { data, error } = await client.auth.signInWithIdToken({
    provider: 'google',
    token: idToken,
  });
  if (error || !data.user) {
    throw toAppError(error ?? 'AUTH_FAILED');
  }
  return {
    userId: data.user.id,
    displayName: extractFirstName(data.user.user_metadata),
    avatarColor: 'pink',
  };
}

// Pulihkan sesi yang tersimpan di perangkat.
export async function restoreAuthSession(client: AuthClientLike): Promise<AuthSession | null> {
  const { data, error } = await client.auth.getSession();
  if (error || !data.session?.user) return null;
  return {
    userId: data.session.user.id,
    displayName: extractFirstName(data.session.user.user_metadata),
    avatarColor: 'pink',
  };
}

// Keluar dari sesi Supabase dan bersihkan penyimpanan sesi terenkripsi lokal.
export async function signOutSession(client: AuthClientLike): Promise<void> {
  await client.auth.signOut();
  await encryptedStorage.removeItem(SECURE_STORE_KEYS.session);
  await encryptedStorage.clearSessionKey();
}

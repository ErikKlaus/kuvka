import { APP_SCHEME } from '@constants/app/appMeta';
import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';
import { toAppError } from './appError';
import { encryptedStorage } from './encryptedStorage';

export interface AuthSession {
  readonly userId: string;
  readonly displayName: string;
  readonly avatarColor: string;
}

export interface AuthUserLike {
  readonly id: string;
  readonly user_metadata?: Record<string, unknown>;
}

export interface AuthClientLike {
  readonly auth: {
    readonly getSession: () => Promise<{
      data: { session: { user: AuthUserLike } | null };
      error: unknown;
    }>;
    readonly signInWithIdToken: (params: { provider: 'google'; token: string }) => Promise<{
      data: { user: AuthUserLike | null };
      error: unknown;
    }>;
    readonly signInWithOAuth?: (params: {
      provider: 'google';
      options: { redirectTo: string; skipBrowserRedirect: boolean };
    }) => Promise<{
      data: { url: string | null };
      error: unknown;
    }>;
    readonly exchangeCodeForSession?: (code: string) => Promise<{
      data: { session: { user: AuthUserLike } | null; user?: AuthUserLike | null };
      error: unknown;
    }>;
    readonly signOut: () => Promise<{ error: unknown }>;
  };
}

export type OpenAuthSessionFn = (
  url: string,
  redirectUrl: string,
) => Promise<{ readonly type: string; readonly url?: string }>;

// URL callback OAuth native untuk skema aplikasi Kuvka.
export const OAUTH_REDIRECT_URL = `${APP_SCHEME}://auth/callback`;

// Ambil nama depan maksimal 20 karakter dari metadata akun Google. O(1)
function extractFirstName(metadata?: Record<string, unknown>): string {
  const full = typeof metadata?.full_name === 'string' ? metadata.full_name : 'Pemain';
  const first = full.trim().split(/\s+/)[0] ?? 'Pemain';
  return first.slice(0, 20);
}

// Ambil parameter code PKCE dari URL callback OAuth. O(1)
export function extractOAuthCode(callbackUrl: string): string | null {
  try {
    const parsed = new URL(callbackUrl);
    return parsed.searchParams.get('code');
  } catch {
    return null;
  }
}

// Jalankan alur Google OAuth PKCE Supabase lewat browser autentikasi sistem.
export async function signInWithGoogleOAuth(
  client: AuthClientLike,
  openAuthSession: OpenAuthSessionFn,
  redirectTo: string = OAUTH_REDIRECT_URL,
): Promise<AuthSession> {
  if (!client.auth.signInWithOAuth || !client.auth.exchangeCodeForSession) {
    throw toAppError('AUTH_FAILED');
  }

  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error || !data.url) {
    throw toAppError(error ?? 'AUTH_FAILED');
  }

  const browserResult = await openAuthSession(data.url, redirectTo);
  if (browserResult.type !== 'success' || !browserResult.url) {
    throw toAppError('AUTH_CANCELLED');
  }

  const code = extractOAuthCode(browserResult.url);
  if (!code) {
    throw toAppError('AUTH_FAILED');
  }

  const exchanged = await client.auth.exchangeCodeForSession(code);
  const user = exchanged.data.session?.user ?? exchanged.data.user ?? null;
  if (exchanged.error || !user) {
    throw toAppError(exchanged.error ?? 'AUTH_FAILED');
  }

  return {
    userId: user.id,
    displayName: extractFirstName(user.user_metadata),
    avatarColor: 'pink',
  };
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

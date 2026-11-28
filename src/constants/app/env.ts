// Nama variabel lingkungan publik yang ikut terbaca di paket aplikasi.
export const PUBLIC_ENV_NAMES = {
  supabaseUrl: 'EXPO_PUBLIC_SUPABASE_URL',
  supabasePublishableKey: 'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
  assetBaseUrl: 'EXPO_PUBLIC_ASSET_BASE_URL',
  googleWebClientId: 'EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID',
} as const;

// Nama rahasia yang tidak boleh berada di aplikasi atau repositori.
export const FORBIDDEN_APP_SECRETS = [
  'SUPABASE_SERVICE_ROLE_KEY',
  'EXPO_PUBLIC_SUPABASE_SERVICE_ROLE_KEY',
  'R2_ACCESS_KEY_ID',
  'R2_SECRET_ACCESS_KEY',
  'EXPO_PUBLIC_R2_ACCESS_KEY_ID',
  'EXPO_PUBLIC_R2_SECRET_ACCESS_KEY',
] as const;

// Awalan nama variabel yang dibaca bundler ke dalam aplikasi.
export const PUBLIC_ENV_PREFIX = 'EXPO_PUBLIC_';

// Kunci logis variabel lingkungan publik.
export type PublicEnvKey = keyof typeof PUBLIC_ENV_NAMES;

// Nilai variabel lingkungan publik yang sudah divalidasi.
export type PublicEnv = Record<PublicEnvKey, string>;

// Nilai mentah variabel lingkungan sebelum divalidasi.
export type RawPublicEnv = Record<PublicEnvKey, string | undefined>;

// Baca variabel dengan akses literal agar bundler Expo dapat menyisipkan nilainya. O(1)
export function collectRawEnv(): RawPublicEnv {
  return {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabasePublishableKey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    assetBaseUrl: process.env.EXPO_PUBLIC_ASSET_BASE_URL,
    googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  };
}

// Validasi semua variabel publik dan lempar Error bila ada yang kosong. O(k) untuk k variabel.
export function readPublicEnv(raw: RawPublicEnv = collectRawEnv()): PublicEnv {
  const keys = Object.keys(PUBLIC_ENV_NAMES) as PublicEnvKey[];
  const missing = keys.filter((key) => !raw[key]?.trim()).map((key) => PUBLIC_ENV_NAMES[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
  return Object.fromEntries(keys.map((key) => [key, (raw[key] as string).trim()])) as PublicEnv;
}

// Konfigurasi minimum klien Supabase: hanya URL dan kunci publik yang wajib.
export type SupabaseEnv = Pick<PublicEnv, 'supabaseUrl' | 'supabasePublishableKey'>;

// Validasi hanya variabel Supabase agar aset dan Google tidak memblokir klien. O(1)
export function readSupabaseEnv(raw: Partial<RawPublicEnv> = collectRawEnv()): SupabaseEnv {
  const required = ['supabaseUrl', 'supabasePublishableKey'] as const;
  const missing = required.filter((key) => !raw[key]?.trim()).map((key) => PUBLIC_ENV_NAMES[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
  return {
    supabaseUrl: (raw.supabaseUrl as string).trim(),
    supabasePublishableKey: (raw.supabasePublishableKey as string).trim(),
  };
}

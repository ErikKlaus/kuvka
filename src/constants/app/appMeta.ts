// Nama aplikasi yang tampil di ikon dan toko.
export const APP_NAME = 'Kuvka';

// Slogan merek dalam bahasa Inggris dan Indonesia bercampur, sesuai arahan produk.
export const APP_TAGLINE = 'Play together, makin kompak.';

// Skema tautan dalam untuk undangan room.
export const APP_SCHEME = 'kuvka';

// Usulan id paket Android dan iOS, belum ditetapkan pemilik produk.
export const PROPOSED_PACKAGE_ID = 'app.kuvka';

// Versi aplikasi yang dibagikan ke penguji.
export const APP_VERSION = '1.0.0';

// Status eksperimen: tidak dirilis ke toko, aset boleh placeholder.
export const IS_EXPERIMENT = true;

// Orientasi layar yang dikunci.
export const APP_ORIENTATION = 'portrait';

// Platform dan batas perangkat yang didukung.
export const PLATFORM_SUPPORT = {
  primaryPlatform: 'android',
  secondaryPlatform: 'ios',
  minAndroidVersion: 8,
  minScreenWidthDp: 320,
  maxScreenWidthDp: 430,
  baseScreenWidthDp: 360,
  isIosBuildPlanned: false,
} as const;

// Nama proyek Supabase untuk pengembangan dan produksi.
export const SUPABASE_PROJECTS = {
  development: 'kuvka-dev',
  production: 'kuvka-prod',
  region: 'Singapore',
} as const;

// Nama bucket Cloudflare R2 untuk gambar konten.
export const ASSET_BUCKET_NAME = 'kuvka-assets';

// Profil build EAS.
export const EAS_PROFILES = ['development', 'preview', 'production'] as const;

// Tipe profil build EAS.
export type EasProfile = (typeof EAS_PROFILES)[number];

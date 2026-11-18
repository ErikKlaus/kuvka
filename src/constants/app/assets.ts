// Folder konten di bucket R2.
export const ASSET_FOLDERS = {
  flags: 'flags',
  questions: 'questions',
  illustrations: 'illustrations',
} as const;

// Tipe folder bucket.
export type AssetFolder = (typeof ASSET_FOLDERS)[keyof typeof ASSET_FOLDERS];

// Batas format, dimensi, dan ukuran per jenis aset dari tabel 18.3.
export const ASSET_LIMITS = {
  flags: {
    format: 'svg',
    fallbackFormat: 'webp',
    maxWidthPx: 320,
    maxHeightPx: 240,
    maxSizeKb: 10,
  },
  questions: { format: 'webp', quality: 75, maxWidthPx: 640, maxHeightPx: 480, maxSizeKb: 40 },
  illustrations: { format: 'webp', quality: 80, maxWidthPx: 720, maxHeightPx: 720, maxSizeKb: 50 },
  appImages: { format: 'png', maxSizeKb: 200 },
  fonts: { format: 'ttf', maxSizeKb: 150, fileCount: 3 },
  icons: { maxWidthDp: 24, maxHeightDp: 24 },
} as const;

// Fon yang dimuat saat layar pembuka: nama, bobot, dan jalur berkas.
export const FONT_FILES = {
  PlusJakartaSans500: {
    family: 'Plus Jakarta Sans',
    weight: 500,
    path: 'assets/fonts/plus-jakarta-sans-500.ttf',
  },
  PlusJakartaSans700: {
    family: 'Plus Jakarta Sans',
    weight: 700,
    path: 'assets/fonts/plus-jakarta-sans-700.ttf',
  },
  LilitaOne400: {
    family: 'Lilita One',
    weight: 400,
    path: 'assets/fonts/lilita-one-400.ttf',
  },
} as const;

// Tipe kunci fon.
export type FontKey = keyof typeof FONT_FILES;

// Berkas ikon aplikasi dan layar pembuka di assets.
export const APP_IMAGE_FILES = {
  icon: 'assets/icon.png',
  adaptiveIcon: 'assets/adaptive-icon.png',
  splash: 'assets/splash.png',
} as const;

// Pola nama berkas kebab-case huruf kecil dengan sufiks versi opsional.
export const ASSET_FILE_NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Versi pertama untuk gambar pengganti.
export const FIRST_REPLACEMENT_VERSION = 2;

// Periksa nama berkas tanpa ekstensi memakai kebab-case. O(n) untuk n karakter.
export function isValidAssetName(name: string): boolean {
  return ASSET_FILE_NAME_PATTERN.test(name);
}

// Beri sufiks versi pada nama berkas pengganti, mis. eiffel-v2. O(1)
export function buildVersionedName(
  name: string,
  version: number = FIRST_REPLACEMENT_VERSION,
): string {
  return `${name}-v${version}`;
}

// Susun path relatif di bucket dari folder, nama, dan ekstensi. O(1)
export function buildAssetPath(folder: AssetFolder, name: string, extension: string): string {
  return `${folder}/${name}.${extension}`;
}

// Gabungkan alamat dasar bucket dengan path relatif tanpa garis miring ganda. O(n)
export function buildAssetUrl(base: string, path: string): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

// Batas panjang nama tampilan pada Edit Profil.
export const PROFILE_NAME_LIMITS = {
  minLength: 1,
  maxLength: 20,
} as const;

// Nama token warna avatar yang boleh dipilih.
export const AVATAR_COLOR_TOKENS = [
  'pink-300',
  'periwinkle-300',
  'butter-300',
  'mint-300',
  'lavender-200',
  'pink-400',
] as const;

// Tipe token warna avatar.
export type AvatarColorToken = (typeof AVATAR_COLOR_TOKENS)[number];

// Warna avatar bawaan untuk profil baru.
export const DEFAULT_AVATAR_COLOR: AvatarColorToken = 'pink-300';

// Tiga angka ringkasan profil.
export const PROFILE_SUMMARY_STATS = ['match', 'win', 'chemistry'] as const;

// Tipe angka ringkasan profil.
export type ProfileSummaryStat = (typeof PROFILE_SUMMARY_STATS)[number];

// Batas isi layar profil dan riwayat.
export const PROFILE_LIMITS = {
  favoriteModes: 3,
  homeHistoryItems: 5,
  maxDrawingsPerPlayer: 100,
  galleryPairsPerPage: 12,
} as const;

// Kata yang harus diketik untuk menghapus akun.
export const DELETE_ACCOUNT_CONFIRM_WORD = 'HAPUS';

// Nama pengganti pemain yang akunnya dihapus pada riwayat pemain lain.
export const DELETED_PLAYER_FALLBACK_NAME = 'Pemain';

// Periksa kata konfirmasi hapus akun dengan huruf persis. O(1)
export function isDeleteConfirmed(input: string): boolean {
  return input.trim() === DELETE_ACCOUNT_CONFIRM_WORD;
}

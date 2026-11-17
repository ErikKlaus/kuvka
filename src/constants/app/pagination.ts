// Baris per panggilan halaman paling banyak. Server menolak p_limit di atas ini.
export const MAX_PAGE_SIZE = 50;

// Ukuran halaman tiap daftar berhalaman dari CLAUDE.md bagian 9.9.
export const PAGE_SIZES = {
  history: 20,
  gallery: 12,
} as const;

// Tipe nama daftar berhalaman.
export type PagedList = keyof typeof PAGE_SIZES;

// Riwayat singkat di Beranda: satu panggilan tanpa halaman lanjutan.
export const HOME_HISTORY_ROWS = 5;

// Daftar berhalaman memakai kursor keyset, bukan offset.
export const PAGINATION_STRATEGY = 'cursor' as const;

// Nama parameter dan kolom hasil RPC daftar berhalaman.
export const PAGE_RPC_FIELDS = {
  limitParam: 'p_limit',
  cursorParam: 'p_cursor',
  itemsKey: 'items',
  nextCursorKey: 'next_cursor',
} as const;

// Nama RPC daftar berhalaman.
export const PAGED_RPC_NAMES = {
  history: 'list_history',
  gallery: 'list_gallery',
} as const;

// Baris kursor: created_at dan id dari baris terakhir halaman sebelumnya.
export type PageCursor = {
  readonly createdAt: string;
  readonly id: string;
};

// Satu halaman hasil: baris dan kursor halaman berikutnya, kosong bila data habis.
export type Page<T> = {
  readonly items: readonly T[];
  readonly nextCursor: PageCursor | null;
};

// Pengaturan FlatList untuk memuat halaman berikutnya saat mendekati ujung.
export const PAGING_LIST_CONFIG = {
  onEndReachedThreshold: 0.5,
  footerLoadingIndicator: true,
  pullToRefreshReloadsFirstPage: true,
} as const;

// Daftar kecil berukuran tetap yang tidak berhalaman.
export const UNPAGED_LISTS = ['players', 'modes', 'avatarColors', 'answerOptions'] as const;

// Memeriksa ukuran halaman: bilangan bulat positif dan tidak melebihi batas. O(1).
export function isValidPageSize(size: number): boolean {
  return Number.isInteger(size) && size >= 1 && size <= MAX_PAGE_SIZE;
}

// Kirim p_limit + 1 ke query agar server tahu ada halaman berikutnya tanpa count. O(1).
export function fetchLimitFor(pageSize: number): number {
  return pageSize + 1;
}

// Tentukan apakah onEndReached boleh memanggil backend lagi. O(1).
export function canLoadNextPage(isLoading: boolean, nextCursor: PageCursor | null): boolean {
  return !isLoading && nextCursor !== null;
}

// Tambahkan halaman baru ke daftar lama dan buang baris ber-id ganda. O(n)
export function appendPage<T extends { readonly id: string }>(
  current: readonly T[],
  incoming: readonly T[],
): readonly T[] {
  const seen = new Set(current.map((item) => item.id));
  return [...current, ...incoming.filter((item) => !seen.has(item.id))];
}

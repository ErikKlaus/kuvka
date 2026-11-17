// Panjang nama tampilan minimum dan maksimum.
export const DISPLAY_NAME_LENGTH = { min: 1, max: 20 } as const;

// Batas percobaan join_room per menit.
export const JOIN_RATE_LIMIT_PER_MINUTE = 10;

// Jendela rate limit dalam milidetik.
export const RATE_LIMIT_WINDOW_MS = 60000;

// Interval heartbeat dalam milidetik.
export const HEARTBEAT_INTERVAL_MS = 10000;

// Pemain terhubung bila last_seen_at lebih muda dari ambang ini, milidetik.
export const CONNECTED_THRESHOLD_MS = 25000;

// Hitung mundur pasangan away dalam milidetik.
export const AWAY_COUNTDOWN_MS = 30000;

// Tenggat snapshot tanpa event dalam milidetik.
export const SNAPSHOT_DEADLINE_MS = 2000;

// Jeda sambung ulang bertahap dalam milidetik.
export const RECONNECT_BACKOFF_MS = [1000, 2000, 4000, 8000] as const;

// Tombol penunda ronde menahan paling lama, milidetik.
export const HOLD_MAX_MS = 30000;

// Jumlah pertandingan terakhir di beranda.
export const HOME_HISTORY_LIMIT = 5;

// Batas baris per panggilan halaman, ditegakkan RPC daftar berhalaman.
export const MAX_PAGE_LIMIT = 50;

// Ukuran halaman riwayat main.
export const HISTORY_PAGE_SIZE = 20;

// Memotong p_limit ke rentang sah 1 sampai MAX_PAGE_LIMIT. O(1).
export function clampPageLimit(requested: number): number {
  if (!Number.isFinite(requested)) return HISTORY_PAGE_SIZE;
  return Math.min(Math.max(Math.trunc(requested), 1), MAX_PAGE_LIMIT);
}

// Memeriksa apakah pemain terhubung dari last_seen_at. O(1).
export function isConnected(lastSeenMs: number, nowMs: number): boolean {
  return nowMs - lastSeenMs < CONNECTED_THRESHOLD_MS;
}

// Nilai Heart Catch per jenis benda.
export const HEART_VALUES = {
  PINK: 10,
  GOLD: 50,
  CRACKED: -20,
  MISSED: 0,
} as const;

// Jenis benda Heart Catch.
export type HeartKind = keyof typeof HEART_VALUES;

// Tangkapan beruntun per kenaikan pengali.
export const COMBO_STEP = 5;

// Pengali skor maksimum.
export const MAX_MULTIPLIER = 3;

// Skor ronde minimum.
export const MIN_ROUND_SCORE = 0;

// Langkah simulasi tetap dalam detik.
export const FIXED_STEP_SECONDS = 1 / 60;

// Selisih frame maksimum dalam milidetik.
export const MAX_FRAME_DELTA_MS = 100;

// Lebar arena logika.
export const ARENA_WIDTH = 360;

// Tinggi arena logika.
export const ARENA_HEIGHT = 540;

// Ukuran object pool benda aktif.
export const OBJECT_POOL_SIZE = 24;

// Frekuensi pembaruan HUD per detik.
export const HUD_UPDATES_PER_SECOND = 4;

// Interval siaran arcade.scores dalam milidetik.
export const ARCADE_BROADCAST_MS = 2000;

// Interval submit skor dalam milidetik.
export const ARCADE_SUBMIT_MS = 10000;

// Toleransi submit setelah tenggat dalam milidetik.
export const ARCADE_SUBMIT_GRACE_MS = 2000;

// Batas skor per detik di server. Asumsi OQ-08: tangkapan emas beruntun pada 3x sekitar 150 poin per tangkapan, ~4 tangkapan/detik.
export const ARCADE_MAX_SCORE_PER_SECOND = 600;

// Skor acuan per detik untuk bot. Asumsi OQ-08: pemain rata-rata, sekitar 15 poin per detik pada kecepatan menengah.
export const ARCADE_REFERENCE_SCORE_PER_SECOND = 15;

// Pengali skor untuk jumlah tangkapan beruntun.
export function comboMultiplier(streak: number): number {
  return Math.min(1 + Math.floor(streak / COMBO_STEP), MAX_MULTIPLIER);
}

// Skor ronde dijepit tidak kurang dari nol.
export function clampRoundScore(score: number): number {
  return Math.max(score, MIN_ROUND_SCORE);
}

// Batas skor yang diterima server untuk detik berjalan tertentu.
export function maxScoreFor(elapsedSeconds: number): number {
  return ARCADE_MAX_SCORE_PER_SECOND * elapsedSeconds;
}

// Hash string 32-bit FNV-1a menjadi seed angka. O(n) untuk n karakter.
export function hashSeed(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

// Generator acak mulberry32, mengembalikan fungsi 0 sampai kurang dari 1.
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

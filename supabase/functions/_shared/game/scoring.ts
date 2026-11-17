// Skor dasar jawaban benar.
export const BASE_SCORE = 100;

// Bonus kecepatan maksimum.
export const SPEED_BONUS_MAX = 100;

// Skor jawaban salah atau kosong.
export const WRONG_SCORE = 0;

// Poin kecocokan pada mode pasangan.
export const MATCH_POINTS = 100;

// Bonus Perfect Sync Heart to Heart per pemain.
export const PERFECT_SYNC_BONUS = 50;

// Pengali persentase.
export const PERCENT = 100;

// Skor jawaban benar: 100 + floor(100 x sisa / durasi), sisa dijepit ke 0 sampai durasi.
export function speedScore(remainingMs: number, durationMs: number): number {
  if (durationMs <= 0) {
    return BASE_SCORE;
  }
  const clamped = Math.min(Math.max(remainingMs, 0), durationMs);
  return BASE_SCORE + Math.floor((SPEED_BONUS_MAX * clamped) / durationMs);
}

// Skor tim adalah jumlah skor anggota. O(n) untuk n anggota.
export function teamScore(memberScores: readonly number[]): number {
  return memberScores.reduce((sum, score) => sum + score, 0);
}

// Persentase kekompakan dibulatkan ke bawah, 0 bila ronde nol.
export function compatibilityPercent(matches: number, rounds: number): number {
  if (rounds <= 0) {
    return 0;
  }
  return Math.floor((matches * PERCENT) / rounds);
}

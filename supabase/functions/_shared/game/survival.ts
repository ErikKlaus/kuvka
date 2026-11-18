// Pemain Survival untuk penentuan pemenang.
export interface SurvivalStanding {
  readonly playerId: string;
  readonly lives: number;
  readonly score: number;
}

// Pengurangan nyawa tiap jawaban salah atau kosong.
export const LIFE_LOSS_PER_MISS = 1;

// Peserta tersisa minimum agar gim berlanjut.
export const SURVIVAL_MIN_ALIVE = 2;

// Menghitung nyawa baru setelah jawaban, tidak kurang dari nol.
export function livesAfterAnswer(lives: number, isCorrect: boolean): number {
  return isCorrect ? lives : Math.max(lives - LIFE_LOSS_PER_MISS, 0);
}

// Peserta tersisih bila nyawa habis.
export function isEliminated(lives: number): boolean {
  return lives <= 0;
}

// Survival selesai bila tersisa satu peserta atau ronde habis.
export function isSurvivalFinished(
  aliveCount: number,
  round: number,
  totalRounds: number,
): boolean {
  return aliveCount < SURVIVAL_MIN_ALIVE || round >= totalRounds;
}

// Urutan pemenang: nyawa terbanyak, lalu skor. Bila semua tersisih, hanya skor. O(n log n).
export function rankSurvival(standings: readonly SurvivalStanding[]): readonly SurvivalStanding[] {
  const allOut = standings.every((s) => isEliminated(s.lives));
  return [...standings].sort((a, b) => {
    if (!allOut && a.lives !== b.lives) {
      return b.lives - a.lives;
    }
    return b.score - a.score;
  });
}

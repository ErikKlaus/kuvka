import {
  ARCADE_SUBMIT_GRACE_MS,
  ARENA_WIDTH,
  HEART_VALUES,
  clampRoundScore,
  comboMultiplier,
  maxScoreFor,
  mulberry32,
} from './arcade.ts';
import type { HeartKind } from './arcade.ts';

export interface SpawnedHeart {
  readonly index: number;
  readonly kind: Exclude<HeartKind, 'MISSED'>;
  readonly x: number;
  readonly speed: number;
}

export interface HeartCatchState {
  readonly score: number;
  readonly streak: number;
  readonly multiplier: number;
}

// Hasilkan urutan benda jatuh Heart Catch yang identik untuk seed yang sama. O(n)
export function spawnHeartSequence(seed: number, count: number): readonly SpawnedHeart[] {
  const rng = mulberry32(seed);
  const items: SpawnedHeart[] = [];

  for (let i = 0; i < count; i += 1) {
    const kindRoll = rng();
    const xRoll = rng();
    const speedRoll = rng();

    const kind: Exclude<HeartKind, 'MISSED'> =
      kindRoll < 0.12 ? 'GOLD' : kindRoll < 0.3 ? 'CRACKED' : 'PINK';

    items.push({
      index: i,
      kind,
      x: Math.round(24 + xRoll * (ARENA_WIDTH - 48)),
      speed: Math.round(140 + speedRoll * 120 + i * 2),
    });
  }

  return items;
}

// Hitung state skor dan combo Heart Catch setelah menangkap atau melewatkan satu benda. O(1)
export function applyHeartCatch(state: HeartCatchState, kind: HeartKind): HeartCatchState {
  if (kind === 'CRACKED' || kind === 'MISSED') {
    const nextScore = clampRoundScore(state.score + HEART_VALUES[kind]);
    return { score: nextScore, streak: 0, multiplier: 1 };
  }

  const nextStreak = state.streak + 1;
  const nextMultiplier = comboMultiplier(nextStreak);
  const gained = HEART_VALUES[kind] * state.multiplier;
  return {
    score: clampRoundScore(state.score + gained),
    streak: nextStreak,
    multiplier: nextMultiplier,
  };
}

// Periksa apakah kiriman skor Arcade Rush berada dalam batas skor per detik dan masa tenggang 2 detik. O(1)
export function isArcadeScoreAllowed(
  score: number,
  elapsedSeconds: number,
  submittedAtMs: number,
  deadlineMs: number,
): boolean {
  if (score < 0 || elapsedSeconds < 0) return false;
  if (submittedAtMs > deadlineMs + ARCADE_SUBMIT_GRACE_MS) return false;
  return score <= maxScoreFor(elapsedSeconds);
}

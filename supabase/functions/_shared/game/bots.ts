import type { BotLevel } from './roomSettings.ts';

// Nama bot dari daftar tetap.
export const BOT_NAMES = ['Mochi', 'Peach', 'Bobo'] as const;

// Tipe union nama bot.
export type BotName = (typeof BOT_NAMES)[number];

// Jumlah bot maksimum per room.
export const MAX_BOTS = 3;

// Rentang pecahan [min, max].
export interface FractionRange {
  readonly min: number;
  readonly max: number;
}

// Profil satu tingkat bot.
export interface BotProfile {
  readonly correctChance: number;
  readonly answerTime: FractionRange;
  readonly arcadeScore: FractionRange;
}

// Tabel Bot Level bagian 4.11 dan 4.15, angka awal (OQ-08).
export const BOT_PROFILES: Readonly<Record<BotLevel, BotProfile>> = {
  EASY: {
    correctChance: 0.5,
    answerTime: { min: 0.5, max: 0.8 },
    arcadeScore: { min: 0.4, max: 0.55 },
  },
  NORMAL: {
    correctChance: 0.7,
    answerTime: { min: 0.3, max: 0.6 },
    arcadeScore: { min: 0.55, max: 0.75 },
  },
  HARD: {
    correctChance: 0.9,
    answerTime: { min: 0.15, max: 0.4 },
    arcadeScore: { min: 0.75, max: 0.9 },
  },
};

// Seed string bot: room_id:round_no:player_id.
export function botSeedString(roomId: string, roundNo: number, playerId: string): string {
  return `${roomId}:${roundNo}:${playerId}`;
}

// Menyisipkan nilai acak 0 sampai 1 ke dalam rentang.
export function lerpRange(range: FractionRange, roll: number): number {
  return range.min + (range.max - range.min) * roll;
}

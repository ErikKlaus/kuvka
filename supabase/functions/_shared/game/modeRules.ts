import type { GameMode } from './gameMode.ts';

// Format pertandingan tiap mode.
export type ModeFormat = 'INDIVIDUAL' | 'PAIR' | 'TEAM' | 'TWO_TEAMS';

// Aturan subjek pada matchMode (bagian 7.3).
export type SubjectRule = 'ALTERNATE' | 'BOTH' | 'NONE';

// Slug kategori yang boleh dipakai mode.
export type CategorySlug =
  | 'general-knowledge'
  | 'guess-the-country'
  | 'relationship'
  | 'partners-family'
  | 'daily-vibes'
  | 'date-travel'
  | 'animals'
  | 'plants'
  | 'objects';

// Dukungan gaya soal pada mode.
export type AnswerStyleSupport = 'QUICK_AND_STUDY_CASE' | 'NONE';

// Struktur aturan satu mode.
export interface ModeRule {
  readonly minPlayers: number;
  readonly maxPlayers: number;
  readonly allowedPlayerCounts: readonly number[];
  readonly humanOnly: boolean;
  readonly botsAllowed: boolean;
  readonly format: ModeFormat;
  readonly hasAnswerKey: boolean;
  readonly subjectRule: SubjectRule;
  readonly categories: readonly CategorySlug[];
  readonly hasScore: boolean;
  readonly usesSpeedBonus: boolean;
  readonly answerStyleSupport: AnswerStyleSupport;
}

const KEYED_CATEGORIES = ['general-knowledge', 'guess-the-country'] as const;
const DOODLE_CATEGORIES = ['animals', 'plants', 'objects'] as const;

// Tabel "Ringkasan syarat mode" bagian 4.10, satu sumber untuk server, lobi, dan strategi.
export const MODE_RULES: Readonly<Record<GameMode, ModeRule>> = {
  SPEED_BATTLE: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 3, 4],
    humanOnly: false,
    botsAllowed: true,
    format: 'INDIVIDUAL',
    hasAnswerKey: true,
    subjectRule: 'NONE',
    categories: KEYED_CATEGORIES,
    hasScore: true,
    usesSpeedBonus: true,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  KNOW_YOUR_PARTNER: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 4],
    humanOnly: true,
    botsAllowed: false,
    format: 'PAIR',
    hasAnswerKey: false,
    subjectRule: 'ALTERNATE',
    categories: ['relationship', 'partners-family'],
    hasScore: true,
    usesSpeedBonus: false,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  HEART_TO_HEART: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 4],
    humanOnly: true,
    botsAllowed: false,
    format: 'PAIR',
    hasAnswerKey: false,
    subjectRule: 'BOTH',
    categories: ['relationship'],
    hasScore: true,
    usesSpeedBonus: false,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  THIS_OR_THAT: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 4],
    humanOnly: true,
    botsAllowed: false,
    format: 'PAIR',
    hasAnswerKey: false,
    subjectRule: 'NONE',
    categories: ['daily-vibes', 'date-travel'],
    hasScore: true,
    usesSpeedBonus: false,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  SURVIVAL: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 3, 4],
    humanOnly: false,
    botsAllowed: true,
    format: 'INDIVIDUAL',
    hasAnswerKey: true,
    subjectRule: 'NONE',
    categories: KEYED_CATEGORIES,
    hasScore: true,
    usesSpeedBonus: true,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  TAG_TEAM: {
    minPlayers: 4,
    maxPlayers: 4,
    allowedPlayerCounts: [4],
    humanOnly: false,
    botsAllowed: true,
    format: 'TWO_TEAMS',
    hasAnswerKey: true,
    subjectRule: 'NONE',
    categories: KEYED_CATEGORIES,
    hasScore: true,
    usesSpeedBonus: true,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  DOODLE_DATE: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 4],
    humanOnly: true,
    botsAllowed: false,
    format: 'PAIR',
    hasAnswerKey: false,
    subjectRule: 'NONE',
    categories: DOODLE_CATEGORIES,
    hasScore: false,
    usesSpeedBonus: false,
    answerStyleSupport: 'QUICK_AND_STUDY_CASE',
  },
  ARCADE_RUSH: {
    minPlayers: 2,
    maxPlayers: 4,
    allowedPlayerCounts: [2, 3, 4],
    humanOnly: false,
    botsAllowed: true,
    format: 'INDIVIDUAL',
    hasAnswerKey: false,
    subjectRule: 'NONE',
    categories: [],
    hasScore: true,
    usesSpeedBonus: false,
    answerStyleSupport: 'NONE',
  },
};

// Memeriksa jumlah peserta sesuai syarat mode.
export function isPlayerCountAllowed(mode: GameMode, count: number): boolean {
  return MODE_RULES[mode].allowedPlayerCounts.includes(count);
}

// Memeriksa apakah mode mengizinkan bot.
export function canUseBots(mode: GameMode): boolean {
  return MODE_RULES[mode].botsAllowed;
}

// Memeriksa apakah mode membentuk tim pada jumlah peserta tertentu.
export function isTeamPlay(mode: GameMode, count: number): boolean {
  const { format } = MODE_RULES[mode];
  if (format === 'PAIR' || format === 'TWO_TEAMS') {
    return true;
  }
  return format === 'INDIVIDUAL' && mode !== 'SURVIVAL' && count === 4;
}

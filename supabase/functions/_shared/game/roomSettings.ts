import type { GameMode } from './gameMode.ts';
import type { QuestionStyle } from './questionStyle.ts';

// Pengaturan yang dapat diubah host di lobi.
export const SETTING_KEYS = [
  'category',
  'rounds',
  'roundTime',
  'answerTime',
  'questionStyle',
  'difficulty',
  'lives',
  'bots',
  'botLevel',
  'lockRoom',
] as const;

// Tipe union kunci pengaturan.
export type SettingKey = (typeof SETTING_KEYS)[number];

// Pilihan Difficulty, Mixed berarti campuran.
export const DIFFICULTY_SETTINGS = ['EASY', 'MEDIUM', 'HARD', 'MIXED'] as const;

// Tipe union Difficulty pengaturan.
export type DifficultySetting = (typeof DIFFICULTY_SETTINGS)[number];

// Tingkat bot.
export const BOT_LEVELS = ['EASY', 'NORMAL', 'HARD'] as const;

// Tipe union tingkat bot.
export type BotLevel = (typeof BOT_LEVELS)[number];

// Pilihan Rounds umum.
export const DEFAULT_ROUND_OPTIONS = [5, 10, 15] as const;

// Pilihan Rounds per mode (bagian 4.10).
export const ROUND_OPTIONS: Readonly<Record<GameMode, readonly number[]>> = {
  SPEED_BATTLE: DEFAULT_ROUND_OPTIONS,
  KNOW_YOUR_PARTNER: DEFAULT_ROUND_OPTIONS,
  HEART_TO_HEART: DEFAULT_ROUND_OPTIONS,
  THIS_OR_THAT: DEFAULT_ROUND_OPTIONS,
  SURVIVAL: [10, 15, 20],
  TAG_TEAM: DEFAULT_ROUND_OPTIONS,
  DOODLE_DATE: [3, 5, 8],
  ARCADE_RUSH: [1, 3, 5],
};

// Rounds bawaan per mode.
export const DEFAULT_ROUNDS: Readonly<Record<GameMode, number>> = {
  SPEED_BATTLE: 10,
  KNOW_YOUR_PARTNER: 10,
  HEART_TO_HEART: 10,
  THIS_OR_THAT: 10,
  SURVIVAL: 10,
  TAG_TEAM: 10,
  DOODLE_DATE: 5,
  ARCADE_RUSH: 3,
};

// Pilihan Round Time Quick untuk Doodle Date dan Arcade Rush, detik.
export const ROUND_TIME_OPTIONS = [30, 45, 60] as const;

// Round Time bawaan dalam detik.
export const DEFAULT_ROUND_TIME = 45;

// Pilihan Answer Time Quick dalam detik.
export const ANSWER_TIME_OPTIONS = [5, 10, 15, 20] as const;

// Pilihan Answer Time Study Case dalam detik.
export const STUDY_CASE_ANSWER_TIME_OPTIONS = [20, 30, 45] as const;

// Answer Time bawaan Quick per mode, detik.
export const DEFAULT_ANSWER_TIME: Readonly<Record<GameMode, number>> = {
  SPEED_BATTLE: 10,
  KNOW_YOUR_PARTNER: 15,
  HEART_TO_HEART: 15,
  THIS_OR_THAT: 10,
  SURVIVAL: 10,
  TAG_TEAM: 10,
  DOODLE_DATE: 10,
  ARCADE_RUSH: 10,
};

// Pilihan nyawa Survival.
export const LIVES_OPTIONS = [1, 3, 5] as const;

// Nyawa bawaan.
export const DEFAULT_LIVES = 3;

// Rentang jumlah bot.
export const BOT_COUNT_RANGE = { min: 0, max: 3 } as const;

// Jumlah bot bawaan.
export const DEFAULT_BOTS = 0;

// Tingkat bot bawaan.
export const DEFAULT_BOT_LEVEL: BotLevel = 'NORMAL';

// Difficulty bawaan.
export const DEFAULT_DIFFICULTY: DifficultySetting = 'MIXED';

// Lock Room bawaan.
export const DEFAULT_LOCK_ROOM = false;

// Pengaturan yang relevan per mode, sisanya disembunyikan dan kembali ke bawaan.
export const SETTINGS_BY_MODE: Readonly<Record<GameMode, readonly SettingKey[]>> = {
  SPEED_BATTLE: [
    'category',
    'rounds',
    'answerTime',
    'questionStyle',
    'difficulty',
    'bots',
    'botLevel',
    'lockRoom',
  ],
  KNOW_YOUR_PARTNER: ['category', 'rounds', 'answerTime', 'questionStyle', 'lockRoom'],
  HEART_TO_HEART: ['category', 'rounds', 'answerTime', 'questionStyle', 'lockRoom'],
  THIS_OR_THAT: ['category', 'rounds', 'answerTime', 'questionStyle', 'lockRoom'],
  SURVIVAL: [
    'category',
    'rounds',
    'answerTime',
    'questionStyle',
    'difficulty',
    'lives',
    'bots',
    'botLevel',
    'lockRoom',
  ],
  TAG_TEAM: [
    'category',
    'rounds',
    'answerTime',
    'questionStyle',
    'difficulty',
    'bots',
    'botLevel',
    'lockRoom',
  ],
  DOODLE_DATE: ['category', 'rounds', 'roundTime', 'questionStyle', 'lockRoom'],
  ARCADE_RUSH: ['rounds', 'roundTime', 'bots', 'botLevel', 'lockRoom'],
};

// Bentuk pengaturan room tersimpan, category null berarti Mixed atau kategori pertama.
export interface RoomSettings {
  readonly mode: GameMode;
  readonly modeQueue?: readonly GameMode[];
  readonly category: string | null;
  readonly rounds: number;
  readonly roundTime: number;
  readonly answerTime: number;
  readonly questionStyle: QuestionStyle;
  readonly difficulty: DifficultySetting;
  readonly lives: number;
  readonly bots: number;
  readonly botLevel: BotLevel;
  readonly lockRoom: boolean;
}

// Mengembalikan seluruh mode terpilih berurutan: mode utama diikuti antrean mode berikutnya. O(n)
export function getSelectedModes(settings: RoomSettings): readonly GameMode[] {
  const queue = settings.modeQueue ?? [];
  const seen = new Set<GameMode>([settings.mode]);
  const ordered: GameMode[] = [settings.mode];
  for (const m of queue) {
    if (!seen.has(m)) {
      seen.add(m);
      ordered.push(m);
    }
  }
  return ordered;
}

// Menambah atau menghapus mode pada daftar playlist, menjaga minimal satu mode tetap terpilih. O(n)
export function toggleModeInPlaylist(settings: RoomSettings, target: GameMode): RoomSettings {
  const current = getSelectedModes(settings);
  if (current.includes(target)) {
    if (current.length <= 1) return settings;
    const remaining = current.filter((m) => m !== target);
    const [nextPrimary, ...rest] = remaining;
    if (!nextPrimary) return settings;
    if (nextPrimary === settings.mode) {
      return { ...settings, modeQueue: rest };
    }
    return {
      ...defaultSettingsFor(nextPrimary),
      lockRoom: settings.lockRoom,
      bots: settings.bots,
      botLevel: settings.botLevel,
      modeQueue: rest,
    };
  }
  return {
    ...settings,
    modeQueue: [...current.slice(1), target],
  };
}

// Memeriksa apakah pengaturan berlaku pada mode. O(n) untuk n pengaturan.
export function isSettingApplicable(mode: GameMode, key: SettingKey): boolean {
  return SETTINGS_BY_MODE[mode].includes(key);
}

// Membuat pengaturan bawaan untuk mode.
export function defaultSettingsFor(mode: GameMode): RoomSettings {
  return {
    mode,
    modeQueue: [],
    category: null,
    rounds: DEFAULT_ROUNDS[mode],
    roundTime: DEFAULT_ROUND_TIME,
    answerTime: DEFAULT_ANSWER_TIME[mode],
    questionStyle: 'MIXED',
    difficulty: DEFAULT_DIFFICULTY,
    lives: DEFAULT_LIVES,
    bots: DEFAULT_BOTS,
    botLevel: DEFAULT_BOT_LEVEL,
    lockRoom: DEFAULT_LOCK_ROOM,
  };
}

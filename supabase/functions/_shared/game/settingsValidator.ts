import type { GameErrorCode } from './errorCodes.ts';
import type { GameMode, TeamId } from './gameMode.ts';
import { isGameMode } from './gameMode.ts';
import { MODE_RULES, canUseBots, isPlayerCountAllowed, isTeamPlay } from './modeRules.ts';
import {
  DOODLE_QUICK_ROUND_SECONDS,
  DOODLE_STUDY_CASE_ROUND_SECONDS,
  QUESTION_STYLES,
} from './questionStyle.ts';
import {
  ANSWER_TIME_OPTIONS,
  BOT_COUNT_RANGE,
  BOT_LEVELS,
  DIFFICULTY_SETTINGS,
  LIVES_OPTIONS,
  ROUND_OPTIONS,
  ROUND_TIME_OPTIONS,
  STUDY_CASE_ANSWER_TIME_OPTIONS,
  defaultSettingsFor,
  isSettingApplicable,
} from './roomSettings.ts';
import type { RoomSettings } from './roomSettings.ts';

export type ValidationResult =
  { readonly ok: true } | { readonly ok: false; readonly code: GameErrorCode };

export interface LobbyPlayer {
  readonly id: string;
  readonly isBot: boolean;
  readonly isReady: boolean;
  readonly team: TeamId | null;
}

export interface StartCheckInput {
  readonly settings: RoomSettings;
  readonly players: readonly LobbyPlayer[];
  readonly availableQuestions: number;
}

export interface StartCheckResult {
  readonly canStart: boolean;
  readonly reasons: readonly GameErrorCode[];
}

// Validasi seluruh kombinasi Room Settings terhadap MODE_RULES dan tabel bagian 4.10. O(1)
export function validateSettings(settings: RoomSettings): ValidationResult {
  if (!isGameMode(settings.mode)) {
    return { ok: false, code: 'INVALID_SETTINGS' };
  }

  if (settings.modeQueue && settings.modeQueue.some((m) => !isGameMode(m))) {
    return { ok: false, code: 'INVALID_SETTINGS' };
  }

  const rule = MODE_RULES[settings.mode];

  if (settings.category !== null) {
    if (rule.categories.length === 0) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
    if (!(rule.categories as readonly string[]).includes(settings.category)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  if (!ROUND_OPTIONS[settings.mode].includes(settings.rounds)) {
    return { ok: false, code: 'INVALID_SETTINGS' };
  }

  if (isSettingApplicable(settings.mode, 'roundTime')) {
    const allowedRoundTimes: readonly number[] =
      settings.mode === 'DOODLE_DATE' && settings.questionStyle === 'STUDY_CASE'
        ? DOODLE_STUDY_CASE_ROUND_SECONDS
        : settings.mode === 'DOODLE_DATE'
          ? [...DOODLE_QUICK_ROUND_SECONDS, ...DOODLE_STUDY_CASE_ROUND_SECONDS]
          : ROUND_TIME_OPTIONS;
    if (!allowedRoundTimes.includes(settings.roundTime)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  } else {
    const allowedAnswerTimes: readonly number[] =
      settings.questionStyle === 'STUDY_CASE'
        ? STUDY_CASE_ANSWER_TIME_OPTIONS
        : ANSWER_TIME_OPTIONS;
    if (!allowedAnswerTimes.includes(settings.answerTime)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  if (isSettingApplicable(settings.mode, 'questionStyle')) {
    if (!(QUESTION_STYLES as readonly string[]).includes(settings.questionStyle)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  if (isSettingApplicable(settings.mode, 'difficulty')) {
    if (!(DIFFICULTY_SETTINGS as readonly string[]).includes(settings.difficulty)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  if (isSettingApplicable(settings.mode, 'lives')) {
    if (!(LIVES_OPTIONS as readonly number[]).includes(settings.lives)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  if (!canUseBots(settings.mode) && settings.bots > 0) {
    return { ok: false, code: 'BOTS_NOT_ALLOWED' };
  }

  if (settings.bots < BOT_COUNT_RANGE.min || settings.bots > BOT_COUNT_RANGE.max) {
    return { ok: false, code: 'INVALID_SETTINGS' };
  }

  if (isSettingApplicable(settings.mode, 'botLevel')) {
    if (!(BOT_LEVELS as readonly string[]).includes(settings.botLevel)) {
      return { ok: false, code: 'INVALID_SETTINGS' };
    }
  }

  return { ok: true };
}

// Kembalikan pengaturan yang tidak berlaku pada mode terpilih ke nilai bawaan. O(1)
export function normalizeSettings(settings: RoomSettings): RoomSettings {
  const defaults = defaultSettingsFor(settings.mode);
  const rule = MODE_RULES[settings.mode];

  const validCategory =
    settings.category !== null && (rule.categories as readonly string[]).includes(settings.category)
      ? settings.category
      : defaults.category;

  const validRounds = ROUND_OPTIONS[settings.mode].includes(settings.rounds)
    ? settings.rounds
    : defaults.rounds;

  const cleanQueue: GameMode[] = [];
  const seenQueue = new Set<GameMode>([settings.mode]);
  for (const m of settings.modeQueue ?? []) {
    if (isGameMode(m) && !seenQueue.has(m)) {
      seenQueue.add(m);
      cleanQueue.push(m);
    }
  }

  return {
    mode: settings.mode,
    modeQueue: cleanQueue,
    category: isSettingApplicable(settings.mode, 'category') ? validCategory : null,
    rounds: validRounds,
    roundTime: isSettingApplicable(settings.mode, 'roundTime')
      ? settings.roundTime
      : defaults.roundTime,
    answerTime: isSettingApplicable(settings.mode, 'answerTime')
      ? settings.answerTime
      : defaults.answerTime,
    questionStyle: isSettingApplicable(settings.mode, 'questionStyle')
      ? settings.questionStyle
      : defaults.questionStyle,
    difficulty: isSettingApplicable(settings.mode, 'difficulty')
      ? settings.difficulty
      : defaults.difficulty,
    lives: isSettingApplicable(settings.mode, 'lives') ? settings.lives : defaults.lives,
    bots: canUseBots(settings.mode) ? settings.bots : 0,
    botLevel: isSettingApplicable(settings.mode, 'botLevel')
      ? settings.botLevel
      : defaults.botLevel,
    lockRoom: settings.lockRoom,
  };
}

// Periksa seluruh syarat memulai pertandingan dan kembalikan daftar alasan yang belum terpenuhi. O(n)
export function canStartGame({
  settings,
  players,
  availableQuestions,
}: StartCheckInput): StartCheckResult {
  const reasons: GameErrorCode[] = [];

  const validation = validateSettings(settings);
  if (!validation.ok) {
    reasons.push(validation.code);
  }

  if (!isPlayerCountAllowed(settings.mode, players.length)) {
    reasons.push('NOT_ENOUGH_PLAYERS');
  }

  const humans = players.filter((p) => !p.isBot);
  if (humans.length === 0) {
    reasons.push('NOT_ENOUGH_PLAYERS');
  } else if (humans.some((p) => !p.isReady)) {
    reasons.push('NOT_ALL_READY');
  }

  if (!canUseBots(settings.mode) && players.some((p) => p.isBot)) {
    reasons.push('BOTS_NOT_ALLOWED');
  }

  if (settings.mode !== 'ARCADE_RUSH' && availableQuestions < settings.rounds) {
    reasons.push('NOT_ENOUGH_QUESTIONS');
  }

  return { canStart: reasons.length === 0, reasons };
}

export interface TeamAssignment {
  readonly isTeamGame: boolean;
  readonly teams: Readonly<Record<TeamId, readonly string[]>>;
  readonly solo: readonly string[];
}

// Susun tim atau perorangan dari daftar peserta termasuk bot sesuai aturan bagian 4.2. O(n)
export function teamsFor(mode: GameMode, players: readonly LobbyPlayer[]): TeamAssignment {
  if (!isTeamPlay(mode, players.length)) {
    return {
      isTeamGame: false,
      teams: { A: [], B: [] },
      solo: players.map((p) => p.id),
    };
  }

  if (players.length === 2) {
    return {
      isTeamGame: true,
      teams: { A: players.map((p) => p.id), B: [] },
      solo: [],
    };
  }

  const teamA: string[] = [];
  const teamB: string[] = [];
  for (const player of players) {
    if (player.team === 'A' && teamA.length < 2) {
      teamA.push(player.id);
    } else if (player.team === 'B' && teamB.length < 2) {
      teamB.push(player.id);
    } else if (teamA.length < 2) {
      teamA.push(player.id);
    } else {
      teamB.push(player.id);
    }
  }

  return {
    isTeamGame: true,
    teams: { A: teamA, B: teamB },
    solo: [],
  };
}

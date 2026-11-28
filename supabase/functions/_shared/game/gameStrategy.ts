import { clampRoundScore } from './arcade.ts';
import type { GameMode, TeamId } from './gameMode.ts';
import { isGameMode } from './gameMode.ts';
import { MODE_RULES } from './modeRules.ts';
import { isDetailPrivate, subjectIndexes } from './partnerRules.ts';
import type { AnswerKind } from './partnerRules.ts';
import {
  MATCH_POINTS,
  PERFECT_SYNC_BONUS,
  WRONG_SCORE,
  compatibilityPercent,
  speedScore,
  teamScore,
} from './scoring.ts';
import { isEliminated, isSurvivalFinished, livesAfterAnswer, rankSurvival } from './survival.ts';
import { pickResponders as pickTagTeamResponders } from './tagTeam.ts';

export interface PlayerState {
  readonly id: string;
  readonly team: TeamId | null;
  readonly score: number;
  readonly lives: number;
}

export interface SubmittedAnswer {
  readonly playerId: string;
  readonly kind: AnswerKind;
  readonly choiceId: string | null;
  readonly value: number | null;
  readonly elapsedMs: number;
}

export interface RoundContext {
  readonly mode: GameMode;
  readonly roundNo: number;
  readonly totalRounds: number;
  readonly durationMs: number;
  readonly correctChoiceId: string | null;
  readonly players: readonly PlayerState[];
  readonly answers: readonly SubmittedAnswer[];
}

export interface RoundResult {
  readonly scoreDeltas: Readonly<Record<string, number>>;
  readonly teamDeltas: Readonly<Record<TeamId, number>>;
  readonly nextLives: Readonly<Record<string, number>>;
  readonly matches: Readonly<Record<string, boolean>>;
  readonly perfectSyncPairs: readonly TeamId[];
}

export interface GameStrategy {
  readonly pickResponders: (
    context: Pick<RoundContext, 'players' | 'roundNo'>,
  ) => readonly string[];
  readonly scoreRound: (context: RoundContext) => RoundResult;
  readonly isFinished: (
    context: Pick<RoundContext, 'roundNo' | 'totalRounds' | 'players'>,
  ) => boolean;
}

// Kelompokkan pemain ke tim A dan B. O(n)
function groupTeams(players: readonly PlayerState[]): Record<TeamId, readonly PlayerState[]> {
  if (players.length === 2) {
    return { A: players, B: [] };
  }
  return {
    A: players.filter((p) => p.team === 'A'),
    B: players.filter((p) => p.team === 'B'),
  };
}

// Strategi Speed Battle: semua pemain menjawab, skor memakai rumus kecepatan.
export const speedBattleMode: GameStrategy = {
  pickResponders: ({ players }) => players.map((p) => p.id),
  scoreRound: (ctx) => {
    const scoreDeltas: Record<string, number> = {};
    for (const player of ctx.players) {
      const answer = ctx.answers.find((a) => a.playerId === player.id && a.kind === 'ANSWER');
      const isCorrect =
        answer !== undefined &&
        ctx.correctChoiceId !== null &&
        answer.choiceId === ctx.correctChoiceId;
      scoreDeltas[player.id] = isCorrect
        ? speedScore(ctx.durationMs - answer.elapsedMs, ctx.durationMs)
        : WRONG_SCORE;
    }

    const teams = groupTeams(ctx.players);
    const teamDeltas: Record<TeamId, number> = {
      A: teamScore(teams.A.map((p) => scoreDeltas[p.id] ?? 0)),
      B: teamScore(teams.B.map((p) => scoreDeltas[p.id] ?? 0)),
    };

    return {
      scoreDeltas,
      teamDeltas,
      nextLives: {},
      matches: {},
      perfectSyncPairs: [],
    };
  },
  isFinished: ({ roundNo, totalRounds }) => roundNo >= totalRounds,
};

// Strategi Survival: perorangan dengan nyawa, selesai bila tersisa 1 atau ronde habis.
export const survivalMode: GameStrategy = {
  pickResponders: ({ players }) => players.filter((p) => !isEliminated(p.lives)).map((p) => p.id),
  scoreRound: (ctx) => {
    const scoreDeltas: Record<string, number> = {};
    const nextLives: Record<string, number> = {};

    for (const player of ctx.players) {
      if (isEliminated(player.lives)) {
        scoreDeltas[player.id] = 0;
        nextLives[player.id] = 0;
        continue;
      }
      const answer = ctx.answers.find((a) => a.playerId === player.id && a.kind === 'ANSWER');
      const isCorrect =
        answer !== undefined &&
        ctx.correctChoiceId !== null &&
        answer.choiceId === ctx.correctChoiceId;
      scoreDeltas[player.id] = isCorrect
        ? speedScore(ctx.durationMs - answer.elapsedMs, ctx.durationMs)
        : WRONG_SCORE;
      nextLives[player.id] = livesAfterAnswer(player.lives, isCorrect);
    }

    return {
      scoreDeltas,
      teamDeltas: { A: 0, B: 0 },
      nextLives,
      matches: {},
      perfectSyncPairs: [],
    };
  },
  isFinished: ({ players, roundNo, totalRounds }) => {
    const aliveCount = players.filter((p) => !isEliminated(p.lives)).length;
    return isSurvivalFinished(aliveCount, roundNo, totalRounds);
  },
};

// Strategi Tag Team: satu penjawab bergantian per tim tiap ronde, skor masuk tim.
export const tagTeamMode: GameStrategy = {
  pickResponders: ({ players, roundNo }) => {
    const teams = groupTeams(players);
    return pickTagTeamResponders(
      { A: teams.A.map((p) => p.id), B: teams.B.map((p) => p.id) },
      roundNo,
    );
  },
  scoreRound: (ctx) => {
    const responders = new Set(tagTeamMode.pickResponders(ctx));
    const scoreDeltas: Record<string, number> = {};

    for (const player of ctx.players) {
      if (!responders.has(player.id)) {
        scoreDeltas[player.id] = 0;
        continue;
      }
      const answer = ctx.answers.find((a) => a.playerId === player.id && a.kind === 'ANSWER');
      const isCorrect =
        answer !== undefined &&
        ctx.correctChoiceId !== null &&
        answer.choiceId === ctx.correctChoiceId;
      scoreDeltas[player.id] = isCorrect
        ? speedScore(ctx.durationMs - answer.elapsedMs, ctx.durationMs)
        : WRONG_SCORE;
    }

    const teams = groupTeams(ctx.players);
    return {
      scoreDeltas,
      teamDeltas: {
        A: teamScore(teams.A.map((p) => scoreDeltas[p.id] ?? 0)),
        B: teamScore(teams.B.map((p) => scoreDeltas[p.id] ?? 0)),
      },
      nextLives: {},
      matches: {},
      perfectSyncPairs: [],
    };
  },
  isFinished: ({ roundNo, totalRounds }) => roundNo >= totalRounds,
};

// Strategi gabungan untuk Know Your Partner (ALTERNATE), Heart to Heart (BOTH), dan This or That (NONE).
export const matchMode: GameStrategy = {
  pickResponders: ({ players }) => players.map((p) => p.id),
  scoreRound: (ctx) => {
    const rule = MODE_RULES[ctx.mode].subjectRule;
    const teams = groupTeams(ctx.players);
    const scoreDeltas: Record<string, number> = {};
    const matches: Record<string, boolean> = {};
    const perfectSyncPairs: TeamId[] = [];

    for (const player of ctx.players) {
      scoreDeltas[player.id] = 0;
    }

    for (const teamId of ['A', 'B'] as const) {
      const pair = teams[teamId];
      if (pair.length !== 2) continue;
      const [first, second] = pair;
      if (!first || !second) continue;

      if (rule === 'NONE') {
        const a1 = ctx.answers.find(
          (a) => a.playerId === first.id && a.kind === 'ANSWER',
        )?.choiceId;
        const a2 = ctx.answers.find(
          (a) => a.playerId === second.id && a.kind === 'ANSWER',
        )?.choiceId;
        const matched = Boolean(a1 && a2 && a1 === a2);
        matches[first.id] = matched;
        matches[second.id] = matched;
        if (matched) {
          scoreDeltas[first.id] = MATCH_POINTS;
          scoreDeltas[second.id] = MATCH_POINTS;
        }
        continue;
      }

      if (rule === 'ALTERNATE') {
        const [subjectIdx] = subjectIndexes('ALTERNATE', ctx.roundNo);
        const subject = subjectIdx === 0 ? first : second;
        const guesser = subjectIdx === 0 ? second : first;
        const subjectAnswer = ctx.answers.find(
          (a) => a.playerId === subject.id && a.kind === 'ANSWER',
        )?.choiceId;
        const guess = ctx.answers.find(
          (a) => a.playerId === guesser.id && a.kind === 'GUESS',
        )?.choiceId;
        const matched = Boolean(subjectAnswer && guess && subjectAnswer === guess);
        matches[subject.id] = matched;
        matches[guesser.id] = matched;
        if (matched) {
          scoreDeltas[subject.id] = MATCH_POINTS;
          scoreDeltas[guesser.id] = MATCH_POINTS;
        }
        continue;
      }

      // Heart to Heart (BOTH): keduanya menjawab dan saling menebak; Perfect Sync +50 masing-masing.
      const firstAnswer = ctx.answers.find(
        (a) => a.playerId === first.id && a.kind === 'ANSWER',
      )?.choiceId;
      const secondAnswer = ctx.answers.find(
        (a) => a.playerId === second.id && a.kind === 'ANSWER',
      )?.choiceId;
      const firstGuess = ctx.answers.find(
        (a) => a.playerId === first.id && a.kind === 'GUESS',
      )?.choiceId;
      const secondGuess = ctx.answers.find(
        (a) => a.playerId === second.id && a.kind === 'GUESS',
      )?.choiceId;

      const firstMatched = Boolean(secondAnswer && firstGuess && firstGuess === secondAnswer);
      const secondMatched = Boolean(firstAnswer && secondGuess && secondGuess === firstAnswer);

      matches[first.id] = firstMatched;
      matches[second.id] = secondMatched;

      if (firstMatched) scoreDeltas[first.id] = (scoreDeltas[first.id] ?? 0) + MATCH_POINTS;
      if (secondMatched) scoreDeltas[second.id] = (scoreDeltas[second.id] ?? 0) + MATCH_POINTS;

      if (firstMatched && secondMatched) {
        scoreDeltas[first.id] = (scoreDeltas[first.id] ?? 0) + PERFECT_SYNC_BONUS;
        scoreDeltas[second.id] = (scoreDeltas[second.id] ?? 0) + PERFECT_SYNC_BONUS;
        perfectSyncPairs.push(teamId);
      }
    }

    return {
      scoreDeltas,
      teamDeltas: {
        A: teamScore(teams.A.map((p) => scoreDeltas[p.id] ?? 0)),
        B: teamScore(teams.B.map((p) => scoreDeltas[p.id] ?? 0)),
      },
      nextLives: {},
      matches,
      perfectSyncPairs,
    };
  },
  isFinished: ({ roundNo, totalRounds }) => roundNo >= totalRounds,
};

// Strategi Doodle Date: santai tanpa skor dan tanpa pemenang.
export const doodleMode: GameStrategy = {
  pickResponders: ({ players }) => players.map((p) => p.id),
  scoreRound: (ctx) => ({
    scoreDeltas: Object.fromEntries(ctx.players.map((p) => [p.id, 0])),
    teamDeltas: { A: 0, B: 0 },
    nextLives: {},
    matches: {},
    perfectSyncPairs: [],
  }),
  isFinished: ({ roundNo, totalRounds }) => roundNo >= totalRounds,
};

// Strategi Arcade Rush: membaca skor ronde dari answers.kind = SCORE dan menjepit >= 0.
export const arcadeMode: GameStrategy = {
  pickResponders: ({ players }) => players.map((p) => p.id),
  scoreRound: (ctx) => {
    const scoreDeltas: Record<string, number> = {};
    for (const player of ctx.players) {
      const entry = ctx.answers.find((a) => a.playerId === player.id && a.kind === 'SCORE');
      scoreDeltas[player.id] = clampRoundScore(entry?.value ?? 0);
    }
    const teams = groupTeams(ctx.players);
    return {
      scoreDeltas,
      teamDeltas: {
        A: teamScore(teams.A.map((p) => scoreDeltas[p.id] ?? 0)),
        B: teamScore(teams.B.map((p) => scoreDeltas[p.id] ?? 0)),
      },
      nextLives: {},
      matches: {},
      perfectSyncPairs: [],
    };
  },
  isFinished: ({ roundNo, totalRounds }) => roundNo >= totalRounds,
};

const STRATEGY_BY_MODE: Readonly<Record<GameMode, GameStrategy>> = {
  SPEED_BATTLE: speedBattleMode,
  SURVIVAL: survivalMode,
  TAG_TEAM: tagTeamMode,
  KNOW_YOUR_PARTNER: matchMode,
  HEART_TO_HEART: matchMode,
  THIS_OR_THAT: matchMode,
  DOODLE_DATE: doodleMode,
  ARCADE_RUSH: arcadeMode,
};

// Ambil strategi mode dari registri delapan mode, lempar INVALID_SETTINGS bila tak dikenal. O(1)
export function getStrategy(mode: GameMode): GameStrategy {
  if (!isGameMode(mode)) {
    throw new Error('INVALID_SETTINGS');
  }
  return STRATEGY_BY_MODE[mode];
}

export interface WinnerOutcome {
  readonly isDraw: boolean;
  readonly winnerIds: readonly string[];
}

// Tentukan pemenang atau seri untuk mode berskor. O(n log n)
export function determineWinner(
  standings: readonly { readonly id: string; readonly score: number }[],
): WinnerOutcome {
  if (standings.length === 0) return { isDraw: false, winnerIds: [] };
  const sorted = [...standings].sort((a, b) => b.score - a.score);
  const topScore = sorted[0]?.score ?? 0;
  const top = sorted.filter((s) => s.score === topScore).map((s) => s.id);
  return { isDraw: top.length > 1, winnerIds: top };
}

export interface PartnerDetail {
  readonly team: TeamId;
  readonly answers: Readonly<Record<string, string | null>>;
  readonly guesses: Readonly<Record<string, string | null>>;
}

// Saring rincian jawaban Heart to Heart agar hanya diterima pasangan pada tim terkait. O(n)
export function filterPartnerDetail(
  mode: GameMode,
  playerCount: number,
  viewerTeam: TeamId,
  details: readonly PartnerDetail[],
): readonly PartnerDetail[] {
  if (!isDetailPrivate(mode, playerCount)) {
    return details;
  }
  return details.filter((d) => d.team === viewerTeam);
}

export { compatibilityPercent, rankSurvival };

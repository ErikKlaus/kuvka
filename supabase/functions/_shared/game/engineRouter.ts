import { simulateBotAnswer } from './botSimulator.ts';
import { botSeedString } from './bots.ts';
import type { GameErrorCode } from './errorCodes.ts';
import type { GameMode, TeamId } from './gameMode.ts';
import { determineWinner, getStrategy } from './gameStrategy.ts';
import type { PlayerState, SubmittedAnswer } from './gameStrategy.ts';
import { isUntimedMode, roundDurationSeconds } from './partnerRules.ts';
import { buildRoundStartedPayload, pickQuestionIds } from './questionEngine.ts';
import type { QuestionKind } from './questionStyle.ts';
import { STUDY_CASE_READ_MS } from './questionStyle.ts';
import { REALTIME_EVENTS, roomChannel } from './realtimeEvents.ts';
import type {
  GameFinishedPayload,
  PartnerRecapEntry,
  RoundClosedPayload,
  RoundStartedPayload,
} from './realtimeEvents.ts';
import { createSeededRng, hashSeed } from './roomHelpers.ts';
import type { BotLevel, RoomSettings } from './roomSettings.ts';
import { canStartGame, validateSettings } from './settingsValidator.ts';

export type EngineAction = 'configure' | 'start' | 'close' | 'next';

export interface EngineRequestBody {
  readonly action: EngineAction;
  readonly roomId: string;
  readonly settings?: RoomSettings;
  readonly roundNo?: number;
}

export interface EnginePlayerRow extends PlayerState {
  readonly userId: string | null;
  readonly isBot: boolean;
  readonly isReady: boolean;
}

export interface EngineRoomRow {
  readonly id: string;
  readonly hostId: string;
  readonly status: 'LOBBY' | 'COUNTDOWN' | 'QUESTION' | 'REVEAL' | 'FINISHED';
  readonly roundNo: number;
  readonly settings: RoomSettings;
  readonly questionIds: readonly string[];
  readonly seed: number;
}

export interface EngineQuestionRow {
  readonly id: string;
  readonly style: QuestionKind;
  readonly context: string | null;
  readonly text: string;
  readonly imagePath: string | null;
  readonly choices: readonly {
    readonly id: string;
    readonly text: string;
    readonly isCorrect: boolean;
  }[];
}

export interface EngineDeps {
  readonly getRoom: (roomId: string) => Promise<EngineRoomRow | null>;
  readonly getPlayers: (roomId: string) => Promise<readonly EnginePlayerRow[]>;
  readonly listPlayableQuestionIds: (settings: RoomSettings) => Promise<readonly string[]>;
  readonly getQuestion: (questionId: string) => Promise<EngineQuestionRow | null>;
  readonly getAnswers: (roomId: string, roundNo: number) => Promise<readonly SubmittedAnswer[]>;
  readonly applySettings: (roomId: string, settings: RoomSettings) => Promise<boolean>;
  readonly applyRoundStart: (input: {
    roomId: string;
    expectedStatus: string;
    expectedRound: number;
    nextRound: number;
    readMs: number;
    durationMs: number;
    questionIds?: readonly string[];
    seed?: number;
  }) => Promise<{ answersOpenMs: number; deadlineMs: number | null; serverNowMs: number } | null>;
  readonly applyRoundResult: (input: {
    roomId: string;
    expectedRound: number;
    nextStatus: 'REVEAL' | 'FINISHED';
    scoreDeltas: Readonly<Record<string, number>>;
    nextLives: Readonly<Record<string, number>>;
  }) => Promise<boolean>;
  readonly broadcast: (channel: string, event: string, payload: unknown) => Promise<void>;
  readonly nowMs: () => number;
}

export type EngineResponse =
  | { readonly ok: true; readonly data?: unknown }
  | { readonly ok: false; readonly status: number; readonly code: GameErrorCode };

const PARTNER_RECAP_MODES: readonly GameMode[] = [
  'KNOW_YOUR_PARTNER',
  'HEART_TO_HEART',
  'THIS_OR_THAT',
];

// Membangun rekap pilihan dan tebakan tiap pemain untuk mode pasangan. O(n)
function buildPartnerRecap(
  players: readonly EnginePlayerRow[],
  answers: readonly SubmittedAnswer[],
): Readonly<Record<string, PartnerRecapEntry>> {
  const recap: Record<string, { answer_choice_id: string | null; guess_choice_id: string | null }> =
    {};
  for (const player of players) {
    recap[player.id] = { answer_choice_id: null, guess_choice_id: null };
  }
  for (const answer of answers) {
    const entry = recap[answer.playerId] ?? { answer_choice_id: null, guess_choice_id: null };
    if (answer.kind === 'ANSWER') {
      entry.answer_choice_id = answer.choiceId;
    } else if (answer.kind === 'GUESS') {
      entry.guess_choice_id = answer.choiceId;
    }
    recap[answer.playerId] = entry;
  }
  return recap;
}

// Membangun payload round.started dan menyiarkannya ke channel room.
async function startSingleRound(
  deps: EngineDeps,
  room: EngineRoomRow,
  players: readonly EnginePlayerRow[],
  expectedStatus: string,
  expectedRound: number,
  nextRound: number,
  questionIds: readonly string[],
  seed: number,
): Promise<EngineResponse> {
  const questionId = questionIds[nextRound - 1];
  if (!questionId) {
    return { ok: false, status: 400, code: 'NOT_ENOUGH_QUESTIONS' };
  }

  const question = await deps.getQuestion(questionId);
  if (!question) {
    return { ok: false, status: 404, code: 'NOT_ENOUGH_QUESTIONS' };
  }

  const untimed = isUntimedMode(room.settings.mode);
  const readMs = untimed ? 0 : question.style === 'STUDY_CASE' ? STUDY_CASE_READ_MS : 0;
  const durationMs = untimed
    ? 0
    : roundDurationSeconds(room.settings.mode, room.settings.answerTime) * 1000;
  const started = await deps.applyRoundStart({
    roomId: room.id,
    expectedStatus,
    expectedRound,
    nextRound,
    readMs,
    durationMs,
    questionIds: expectedRound === 0 ? questionIds : undefined,
    seed: expectedRound === 0 ? seed : undefined,
  });

  if (!started) {
    return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
  }

  const strategy = getStrategy(room.settings.mode);
  const responderIds = strategy.pickResponders({ players, roundNo: nextRound });
  const botLockMs: Record<string, number> = {};

  for (const p of players) {
    if (!p.isBot) continue;
    const rng = createSeededRng(hashSeed(botSeedString(room.id, nextRound, p.id)));
    const sim = simulateBotAnswer(
      {
        choices: question.choices.map((c) => ({ id: c.id, isCorrect: c.isCorrect })),
        durationMs,
        kind: question.style,
      },
      room.settings.botLevel as BotLevel,
      rng,
    );
    botLockMs[p.id] = sim.elapsedMs;
  }

  const payload: RoundStartedPayload = buildRoundStartedPayload({
    roundNo: nextRound,
    questionId: question.id,
    context: question.context,
    text: question.text,
    choices: question.choices.map((c) => ({ id: c.id, text: c.text })),
    imagePath: question.imagePath,
    answersOpenMs: started.answersOpenMs,
    deadlineMs: started.deadlineMs,
    serverNowMs: started.serverNowMs,
    responderIds,
    botLockMs,
  });

  await deps.broadcast(roomChannel(room.id), REALTIME_EVENTS.roundStarted, payload);
  return { ok: true, data: { roundNo: nextRound, round: payload } };
}

// Router murni Edge Function game-engine untuk aksi configure, start, close, dan next.
export async function handleEngineRequest(
  userId: string,
  body: EngineRequestBody,
  deps: EngineDeps,
): Promise<EngineResponse> {
  const room = await deps.getRoom(body.roomId);
  if (!room) {
    return { ok: false, status: 404, code: 'ROOM_NOT_FOUND' };
  }

  const players = await deps.getPlayers(room.id);
  const isMember = players.some((p) => p.userId === userId);
  if (!isMember) {
    return { ok: false, status: 403, code: 'NOT_MEMBER' };
  }

  if (body.action === 'configure') {
    if (room.hostId !== userId) {
      return { ok: false, status: 403, code: 'NOT_HOST' };
    }
    if (!body.settings) {
      return { ok: false, status: 400, code: 'INVALID_SETTINGS' };
    }
    const validation = validateSettings(body.settings);
    if (!validation.ok) {
      return { ok: false, status: 400, code: validation.code };
    }
    const applied = await deps.applySettings(room.id, body.settings);
    if (!applied) {
      return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
    }
    await deps.broadcast(roomChannel(room.id), REALTIME_EVENTS.roomState, {
      round_no: room.roundNo,
      settings: body.settings,
    });
    return { ok: true };
  }

  if (body.action === 'start') {
    if (room.hostId !== userId) {
      return { ok: false, status: 403, code: 'NOT_HOST' };
    }
    if (room.status !== 'LOBBY') {
      return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
    }
    const pool = await deps.listPlayableQuestionIds(room.settings);
    const check = canStartGame({
      settings: room.settings,
      players,
      availableQuestions: pool.length,
    });
    if (!check.canStart) {
      return { ok: false, status: 400, code: check.reasons[0] ?? 'INVALID_SETTINGS' };
    }
    const seed = hashSeed(`${room.id}:${deps.nowMs()}`) & 0x7fffffff;
    const picked = pickQuestionIds(pool, room.settings.rounds, createSeededRng(seed));
    return startSingleRound(deps, room, players, 'LOBBY', 0, 1, picked, seed);
  }

  if (body.action === 'close') {
    const roundNo = body.roundNo ?? room.roundNo;
    if (room.status !== 'QUESTION' || room.roundNo !== roundNo) {
      return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
    }

    const questionId = room.questionIds[roundNo - 1];
    const question = questionId ? await deps.getQuestion(questionId) : null;
    const correctChoiceId = question?.choices.find((c) => c.isCorrect)?.id ?? null;
    const humanAnswers = await deps.getAnswers(room.id, roundNo);
    const durationMs = roundDurationSeconds(room.settings.mode, room.settings.answerTime) * 1000;

    const botAnswers: SubmittedAnswer[] = [];
    if (question) {
      for (const p of players) {
        if (!p.isBot) continue;
        const rng = createSeededRng(hashSeed(botSeedString(room.id, roundNo, p.id)));
        const sim = simulateBotAnswer(
          {
            choices: question.choices.map((c) => ({ id: c.id, isCorrect: c.isCorrect })),
            durationMs,
            kind: question.style,
          },
          room.settings.botLevel as BotLevel,
          rng,
        );
        botAnswers.push({
          playerId: p.id,
          kind: 'ANSWER',
          choiceId: sim.choiceId,
          value: null,
          elapsedMs: sim.elapsedMs,
        });
      }
    }

    const strategy = getStrategy(room.settings.mode as GameMode);
    const result = strategy.scoreRound({
      mode: room.settings.mode,
      roundNo,
      totalRounds: room.settings.rounds,
      durationMs,
      correctChoiceId,
      players,
      answers: [...humanAnswers, ...botAnswers],
    });

    const updatedPlayers: PlayerState[] = players.map((p) => ({
      id: p.id,
      team: p.team as TeamId | null,
      score: p.score + (result.scoreDeltas[p.id] ?? 0),
      lives: result.nextLives[p.id] ?? p.lives,
    }));

    const finished = strategy.isFinished({
      roundNo,
      totalRounds: room.settings.rounds,
      players: updatedPlayers,
    });
    const nextStatus = finished ? 'FINISHED' : 'REVEAL';

    const applied = await deps.applyRoundResult({
      roomId: room.id,
      expectedRound: roundNo,
      nextStatus,
      scoreDeltas: result.scoreDeltas,
      nextLives: result.nextLives,
    });
    if (!applied) {
      return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
    }

    const standings = [...updatedPlayers]
      .sort((a, b) => b.score - a.score)
      .map((p) => ({ player_id: p.id, score: p.score }));

    const nextQuestionId = room.questionIds[roundNo];
    const nextQuestion = nextQuestionId ? await deps.getQuestion(nextQuestionId) : null;

    const isPartnerRecapMode = PARTNER_RECAP_MODES.includes(room.settings.mode);
    const closedPayload: RoundClosedPayload = {
      round_no: roundNo,
      correct_choice_id: correctChoiceId,
      matches: result.matches,
      round_scores: result.scoreDeltas,
      lives: result.nextLives,
      standings,
      next_image_path: nextQuestion?.imagePath ?? null,
      ...(isPartnerRecapMode
        ? {
            partner_recap: buildPartnerRecap(players, humanAnswers),
            perfect_sync_pairs: result.perfectSyncPairs,
          }
        : {}),
    };
    await deps.broadcast(roomChannel(room.id), REALTIME_EVENTS.roundClosed, closedPayload);

    let finishedPayload: GameFinishedPayload | undefined;
    if (finished) {
      const outcome = determineWinner(updatedPlayers.map((p) => ({ id: p.id, score: p.score })));
      finishedPayload = {
        round_no: roundNo,
        standings,
        winner_ids: outcome.winnerIds,
      };
      await deps.broadcast(roomChannel(room.id), REALTIME_EVENTS.gameFinished, finishedPayload);
    }

    return {
      ok: true,
      data: {
        nextStatus,
        roundClosed: closedPayload,
        ...(finishedPayload ? { gameFinished: finishedPayload } : {}),
      },
    };
  }

  if (body.action === 'next') {
    const roundNo = body.roundNo ?? room.roundNo;
    if (room.status !== 'REVEAL' || room.roundNo !== roundNo) {
      return { ok: false, status: 409, code: 'STATUS_CONFLICT' };
    }
    return startSingleRound(
      deps,
      room,
      players,
      'REVEAL',
      roundNo,
      roundNo + 1,
      room.questionIds,
      room.seed,
    );
  }

  return { ok: false, status: 400, code: 'INVALID_SETTINGS' };
}

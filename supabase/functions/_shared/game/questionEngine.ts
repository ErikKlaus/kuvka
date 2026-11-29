import { CHOICE_COUNT_BY_GROUP, hasSubjectPlaceholder } from './questionBank.ts';
import type { ModeGroup } from './questionBank.ts';
import {
  QUESTION_LIMITS,
  STUDY_CASE_READ_MS,
  fitsQuestionLimits,
  pickQuestionKind,
} from './questionStyle.ts';
import type { QuestionKind, QuestionStyle } from './questionStyle.ts';
import type { RoundStartedPayload } from './realtimeEvents.ts';

// Pilih k ID soal unik secara acak dalam O(k) menggunakan partial Fisher-Yates. O(k)
export function pickQuestionIds(
  pool: readonly string[],
  count: number,
  rng: () => number,
): readonly string[] {
  const uniquePool = [...new Set(pool)];
  const safeCount = Math.min(Math.max(0, count), uniquePool.length);
  const copy = [...uniquePool];
  const picked: string[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    const remaining = copy.length - i;
    const swapIdx = i + Math.floor(rng() * remaining);
    const chosen = copy[swapIdx]!;
    copy[swapIdx] = copy[i]!;
    copy[i] = chosen;
    picked.push(chosen);
  }

  return picked;
}

// Tetapkan gaya soal tiap ronde (Quick, Study Case, atau Mixed 60%). O(n)
export function planRounds(
  totalRounds: number,
  style: QuestionStyle,
  rng: () => number,
): readonly QuestionKind[] {
  const plan: QuestionKind[] = [];
  for (let i = 0; i < totalRounds; i += 1) {
    plan.push(pickQuestionKind(style, rng()));
  }
  return plan;
}

export interface PlayableChoice {
  readonly text: string;
  readonly isCorrect: boolean;
}

export interface PlayableQuestionInput {
  readonly isActive: boolean;
  readonly modeGroup: ModeGroup;
  readonly style: QuestionKind;
  readonly context: string | null;
  readonly text: string;
  readonly choices: readonly PlayableChoice[];
}

// Periksa kelayakan soal sesuai penjagaan bank soal bagian 7.10 dan 4.16. O(n)
export function isPlayableQuestion(question: PlayableQuestionInput): boolean {
  if (!question.isActive) return false;

  const expectedChoices = CHOICE_COUNT_BY_GROUP[question.modeGroup];
  if (question.choices.length !== expectedChoices) return false;

  if (question.modeGroup === 'DRAW') {
    const promptMax = QUESTION_LIMITS[question.style].promptMax;
    return question.text.length > 0 && question.text.length <= promptMax;
  }

  const contextText = question.context ?? '';
  if (
    !fitsQuestionLimits(
      question.style,
      contextText,
      question.text,
      question.choices.map((c) => c.text),
    )
  ) {
    return false;
  }

  if (question.modeGroup === 'KEYED') {
    const correctCount = question.choices.filter((c) => c.isCorrect).length;
    if (correctCount !== 1) return false;
  }

  if (question.modeGroup === 'PARTNER') {
    const hasPlaceholder =
      hasSubjectPlaceholder(question.text) || hasSubjectPlaceholder(contextText);
    if (!hasPlaceholder) return false;
  }

  return true;
}

export interface BuildRoundStartedInput {
  readonly roundNo: number;
  readonly questionId: string;
  readonly context: string | null;
  readonly text: string;
  readonly choices: readonly {
    readonly id: string;
    readonly text: string;
    readonly is_correct?: boolean;
  }[];
  readonly imagePath: string | null;
  readonly answersOpenMs: number;
  readonly deadlineMs: number | null;
  readonly serverNowMs: number;
  readonly responderIds: readonly string[];
  readonly botLockMs: Readonly<Record<string, number>>;
  readonly theme?: string;
  readonly seed?: number;
}

// Bentuk payload round.started tanpa pernah menyertakan kunci jawaban is_correct. O(n)
export function buildRoundStartedPayload(input: BuildRoundStartedInput): RoundStartedPayload {
  return {
    round_no: input.roundNo,
    question_id: input.questionId,
    context: input.context,
    text: input.text,
    choices: input.choices.map((c) => ({ id: c.id, text: c.text })),
    image_path: input.imagePath,
    answers_open_ms: input.answersOpenMs,
    deadline_ms: input.deadlineMs,
    server_now_ms: input.serverNowMs,
    responder_ids: [...input.responderIds],
    bot_lock_ms: { ...input.botLockMs },
    ...(input.theme === undefined ? {} : { theme: input.theme }),
    ...(input.seed === undefined ? {} : { seed: input.seed }),
  };
}

export interface RoundTiming {
  readonly answersOpenMs: number;
  readonly deadlineMs: number;
  readonly readMs: number;
  readonly durationMs: number;
}

// Hitung waktu buka jawaban dan tenggat ronde dari serverNowMs (Study Case +6 detik baca). O(1)
export function computeRoundTiming(
  serverNowMs: number,
  answerSeconds: number,
  kind: QuestionKind,
): RoundTiming {
  const readMs = kind === 'STUDY_CASE' ? STUDY_CASE_READ_MS : 0;
  const durationMs = Math.max(1000, answerSeconds * 1000);
  const answersOpenMs = serverNowMs + readMs;
  const deadlineMs = answersOpenMs + durationMs;
  return { answersOpenMs, deadlineMs, readMs, durationMs };
}

// Acak urutan opsi jawaban secara deterministik memakai rng ber-seed agar semua pemain melihat urutan sama. O(n)
export function shuffleChoices<T>(choices: readonly T[], rng: () => number): readonly T[] {
  const copy = [...choices];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

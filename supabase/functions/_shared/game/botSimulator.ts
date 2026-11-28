import { ARCADE_REFERENCE_SCORE_PER_SECOND } from './arcade.ts';
import { BOT_PROFILES, lerpRange } from './bots.ts';
import { STUDY_CASE_READ_MS } from './questionStyle.ts';
import type { QuestionKind } from './questionStyle.ts';
import type { BotLevel } from './roomSettings.ts';

export interface BotQuestionInput {
  readonly choices: readonly { readonly id: string; readonly isCorrect: boolean }[];
  readonly durationMs: number;
  readonly kind?: QuestionKind;
}

export interface BotAnswerResult {
  readonly choiceId: string;
  readonly elapsedMs: number;
}

// Simulasikan jawaban dan waktu jawab bot secara deterministik dengan rng mulberry32. O(n)
export function simulateBotAnswer(
  question: BotQuestionInput,
  level: BotLevel,
  rng: () => number,
): BotAnswerResult {
  const profile = BOT_PROFILES[level];
  const correctChoice = question.choices.find((c) => c.isCorrect);
  const wrongChoices = question.choices.filter((c) => !c.isCorrect);

  const accuracyRoll = rng();
  const timeRoll = rng();
  const wrongPickRoll = rng();

  const shouldAnswerCorrect = correctChoice !== undefined && accuracyRoll < profile.correctChance;
  const fallbackChoice = question.choices[0];
  let choiceId = fallbackChoice?.id ?? '';

  if (shouldAnswerCorrect && correctChoice) {
    choiceId = correctChoice.id;
  } else if (wrongChoices.length > 0) {
    const idx = Math.min(Math.floor(wrongPickRoll * wrongChoices.length), wrongChoices.length - 1);
    choiceId = wrongChoices[idx]?.id ?? choiceId;
  }

  const fraction = lerpRange(profile.answerTime, timeRoll);
  const readDelayMs = question.kind === 'STUDY_CASE' ? STUDY_CASE_READ_MS : 0;
  const elapsedMs = readDelayMs + Math.round(question.durationMs * fraction);

  return { choiceId, elapsedMs };
}

// Simulasikan skor ronde Arcade Rush untuk bot sesuai profil tingkat. O(1)
export function simulateBotScore(level: BotLevel, seconds: number, rng: () => number): number {
  const profile = BOT_PROFILES[level];
  const fraction = lerpRange(profile.arcadeScore, rng());
  return Math.round(ARCADE_REFERENCE_SCORE_PER_SECOND * seconds * fraction);
}

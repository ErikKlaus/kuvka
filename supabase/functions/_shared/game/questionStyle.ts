// Gaya soal yang dipilih host di Room Settings.
export const QUESTION_STYLES = ['QUICK', 'STUDY_CASE', 'MIXED'] as const;

// Tipe union gaya soal pada pengaturan.
export type QuestionStyle = (typeof QUESTION_STYLES)[number];

// Gaya soal nyata pada satu ronde, tanpa Mixed.
export const QUESTION_KINDS = ['QUICK', 'STUDY_CASE'] as const;

// Tipe union gaya soal satu ronde.
export type QuestionKind = (typeof QUESTION_KINDS)[number];

// Gaya soal bawaan pengaturan.
export const DEFAULT_QUESTION_STYLE: QuestionStyle = 'MIXED';

// Batas panjang soal Quick (bagian 4.16): tanpa cerita, teks 90, opsi 24.
export const QUICK_LIMITS = {
  contextMin: 0,
  contextMax: 0,
  textMax: 90,
  choiceMin: 1,
  choiceMax: 24,
  promptMax: 24,
} as const;

// Batas panjang soal Study Case (bagian 4.16): cerita 80-240, teks 140, opsi 30-90.
export const STUDY_CASE_LIMITS = {
  contextMin: 80,
  contextMax: 240,
  textMax: 140,
  choiceMin: 30,
  choiceMax: 90,
  promptMax: 90,
} as const;

// Jumlah kalimat cerita situasi Study Case.
export const STUDY_CASE_SENTENCES = { min: 2, max: 3 } as const;

// Batas panjang per gaya soal.
export const QUESTION_LIMITS = {
  QUICK: QUICK_LIMITS,
  STUDY_CASE: STUDY_CASE_LIMITS,
} as const;

// Answer Time bawaan Quick dalam detik.
export const QUICK_ANSWER_SECONDS = 10;

// Answer Time bawaan Study Case dalam detik.
export const STUDY_CASE_ANSWER_SECONDS = 30;

// Waktu baca Study Case dalam milidetik, opsi redup dan timer belum jalan.
export const STUDY_CASE_READ_MS = 6000;

// Peluang soal Study Case pada gaya Mixed (OQ-08: angka awal).
export const MIXED_STUDY_CASE_PROBABILITY = 0.6;

// Pilihan Round Time Doodle Date untuk tema Quick, dalam detik.
export const DOODLE_QUICK_ROUND_SECONDS = [30, 45, 60] as const;

// Pilihan Round Time Doodle Date untuk tema Study Case, dalam detik.
export const DOODLE_STUDY_CASE_ROUND_SECONDS = [60, 90] as const;

// Tema Study Case untuk mode berkunci jawaban.
export const KEYED_STUDY_THEMES = [
  'DAILY_LIFE',
  'MONEY_SMART',
  'WORK_STUDY',
  'HEALTH_BASICS',
] as const;

// Tipe union tema Study Case mode berkunci.
export type KeyedStudyTheme = (typeof KEYED_STUDY_THEMES)[number];

// Tema Study Case untuk mode pasangan.
export const PARTNER_STUDY_THEMES = [
  'COMMUNICATION',
  'SHARED_MONEY',
  'CAREER_DISTANCE',
  'FAMILY',
  'FUTURE_PLANS',
] as const;

// Tipe union tema Study Case mode pasangan.
export type PartnerStudyTheme = (typeof PARTNER_STUDY_THEMES)[number];

// Memilih gaya soal satu ronde dari pengaturan dan angka acak 0 sampai 1.
export function pickQuestionKind(style: QuestionStyle, roll: number): QuestionKind {
  if (style === 'MIXED') {
    return roll < MIXED_STUDY_CASE_PROBABILITY ? 'STUDY_CASE' : 'QUICK';
  }
  return style;
}

// Answer Time ronde: Study Case selalu bawaannya, Quick memakai pilihan host.
export function answerSecondsFor(kind: QuestionKind, hostSeconds: number): number {
  return kind === 'STUDY_CASE' ? STUDY_CASE_ANSWER_SECONDS : hostSeconds;
}

// Memeriksa panjang konteks, teks, dan semua opsi terhadap batas gaya. O(n) untuk n opsi.
export function fitsQuestionLimits(
  kind: QuestionKind,
  context: string,
  text: string,
  choices: readonly string[],
): boolean {
  const limits = QUESTION_LIMITS[kind];
  const contextOk = context.length >= limits.contextMin && context.length <= limits.contextMax;
  const textOk = text.length > 0 && text.length <= limits.textMax;
  const choicesOk = choices.every(
    (choice) => choice.length >= limits.choiceMin && choice.length <= limits.choiceMax,
  );
  return contextOk && textOk && choicesOk;
}

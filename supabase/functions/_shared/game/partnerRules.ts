import type { GameMode } from './gameMode.ts';
import type { SubjectRule } from './modeRules.ts';

// Answer Time bawaan Know Your Partner dalam detik.
export const KNOW_YOUR_PARTNER_ANSWER_SECONDS = 15;

// Pengali durasi Heart to Heart: satu timer untuk dua langkah.
export const HEART_TO_HEART_TIMER_FACTOR = 2;

// Langkah Heart to Heart.
export const HEART_TO_HEART_STEPS = ['SELF_ANSWER', 'GUESS_PARTNER'] as const;

// Tipe union langkah Heart to Heart.
export type HeartToHeartStep = (typeof HEART_TO_HEART_STEPS)[number];

// Jenis jawaban tersimpan pada answers.kind.
export const ANSWER_KINDS = ['ANSWER', 'GUESS', 'SCORE'] as const;

// Tipe union jenis jawaban.
export type AnswerKind = (typeof ANSWER_KINDS)[number];

// Mode pasangan yang rincian jawabannya privat pada room 4 pemain.
export const PRIVATE_DETAIL_MODES: readonly GameMode[] = ['KNOW_YOUR_PARTNER', 'HEART_TO_HEART'];

// Memeriksa apakah mode memakai alur dua langkah: jawab sendiri lalu tebak pasangan.
export function isDualAnswerMode(mode: GameMode): boolean {
  return mode === 'KNOW_YOUR_PARTNER' || mode === 'HEART_TO_HEART';
}

// Memeriksa apakah mode bermain santai tanpa batas waktu tiap ronde.
export function isUntimedMode(mode: GameMode): boolean {
  return mode === 'KNOW_YOUR_PARTNER' || mode === 'HEART_TO_HEART';
}

// Menghitung durasi total ronde dalam detik; mode santai tanpa timer mengembalikan 0.
export function roundDurationSeconds(mode: GameMode, answerTime: number): number {
  if (isUntimedMode(mode)) return 0;
  return isDualAnswerMode(mode) ? answerTime * HEART_TO_HEART_TIMER_FACTOR : answerTime;
}

// Total timer Heart to Heart dalam detik dari Answer Time per langkah.
export function heartToHeartSeconds(answerSeconds: number): number {
  return answerSeconds * HEART_TO_HEART_TIMER_FACTOR;
}

// Rincian jawaban hanya dikirim ke pasangan pada room 4 pemain.
export function isDetailPrivate(mode: GameMode, playerCount: number): boolean {
  return PRIVATE_DETAIL_MODES.includes(mode) && playerCount === 4;
}

// Subjek ronde: ALTERNATE bergantian per ronde, BOTH keduanya, NONE tanpa. Indeks anggota pasangan. O(1).
export function subjectIndexes(rule: SubjectRule, roundNo: number): readonly number[] {
  if (rule === 'BOTH') {
    return [0, 1];
  }
  return rule === 'ALTERNATE' ? [(roundNo - 1) % 2] : [];
}

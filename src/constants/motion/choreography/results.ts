import type { CueStep, CurveName } from './types';

// Durasi tayang layar hasil ronde dari CLAUDE.md bagian 4.3, 4.5, dan 4.14.
export const REVEAL_DURATION_MS = {
  standard: 3000,
  pairGuess: 5000,
  doodle: 8000,
} as const;

// Urutan WinnerReveal pada hasil akhir: judul, mahkota, kartu juara, konfeti, statistik, tombol.
export const WINNER_REVEAL: readonly CueStep[] = [
  { id: 'winnerTitle', delayMs: 0, durationMs: 420, preset: 'pop', haptic: true },
  { id: 'mascotHappy', delayMs: 160, durationMs: 420, preset: 'pop' },
  { id: 'championCard', delayMs: 420, durationMs: 380, preset: 'pop', confetti: 'WINNER' },
  { id: 'runnerUpCard', delayMs: 640, durationMs: 320, preset: 'fadeUp' },
  { id: 'scoreCountUp', delayMs: 700, durationMs: 1100, preset: 'none' },
  { id: 'statsRow', delayMs: 1100, durationMs: 320, preset: 'fadeUp' },
  { id: 'actionButtons', delayMs: 1500, durationMs: 320, preset: 'fadeUp' },
];

// Urutan "Seri nih!": tanpa confetti, kedua kartu sejajar dan masuk bersamaan.
export const SERI_NIH: readonly CueStep[] = [
  { id: 'seriTitle', delayMs: 0, durationMs: 360, preset: 'pop' },
  { id: 'mascotSurprisedSoft', delayMs: 120, durationMs: 320, preset: 'pop' },
  { id: 'tieCards', delayMs: 320, durationMs: 340, preset: 'fadeUp' },
  { id: 'scoreCountUp', delayMs: 420, durationMs: 900, preset: 'none' },
  { id: 'actionButtons', delayMs: 1000, durationMs: 320, preset: 'fadeUp' },
];

// Urutan "It's a Match!": spanduk memantul, hati naik, kartu perbandingan, kekompakan.
export const ITS_A_MATCH: readonly CueStep[] = [
  {
    id: 'matchBanner',
    delayMs: 0,
    durationMs: 360,
    preset: 'pop',
    confetti: 'MATCH',
    haptic: true,
  },
  { id: 'heartsRise', delayMs: 100, durationMs: 1800, preset: 'none' },
  { id: 'compareCardLeft', delayMs: 260, durationMs: 320, preset: 'slideIn' },
  { id: 'compareCardRight', delayMs: 340, durationMs: 320, preset: 'slideIn' },
  { id: 'centerHeart', delayMs: 600, durationMs: 300, preset: 'pop' },
  { id: 'syncMeter', delayMs: 800, durationMs: 700, preset: 'none' },
];

// Urutan Perfect Sync: dua hati bertemu di tengah, berdenyut, lalu persentase muncul.
export const PERFECT_SYNC: readonly CueStep[] = [
  { id: 'heartLeftTravel', delayMs: 0, durationMs: 700, preset: 'slideIn' },
  { id: 'heartRightTravel', delayMs: 0, durationMs: 700, preset: 'slideIn' },
  {
    id: 'heartMerge',
    delayMs: 700,
    durationMs: 380,
    preset: 'pop',
    confetti: 'PERFECT_SYNC',
    haptic: true,
  },
  { id: 'syncPercent', delayMs: 1000, durationMs: 900, preset: 'none' },
  { id: 'syncTitle', delayMs: 1100, durationMs: 340, preset: 'pop' },
  { id: 'actionButtons', delayMs: 1700, durationMs: 320, preset: 'fadeUp' },
];

// Gerak dua hati Perfect Sync: jarak awal dari tengah, hentakan, dan denyut sesudah bertemu.
export const PERFECT_SYNC_HEARTS = {
  startOffsetXPx: 96,
  rotateFromDeg: 18,
  mergeScalePeak: 1.35,
  pulseScale: 1.1,
  pulsePeriodMs: 900,
  pulseCycles: 2,
  curve: 'outBack' as CurveName,
} as const;

// Hitung naik skor: durasi dasar, tambahan per poin, batas, dan kurva.
export const SCORE_COUNT_UP = {
  baseMs: 500,
  perPointMs: 3,
  maxMs: 1400,
  curve: 'outCubic' as CurveName,
  tickScalePeak: 1.04,
  tickMs: 90,
} as const;

// Skor tambahan "+172" melayang naik lalu menyatu ke total skor.
export const SCORE_DELTA_FLY = {
  riseYPx: 18,
  popMs: 260,
  holdMs: 500,
  mergeMs: 320,
  scalePeak: 1.15,
} as const;

// Klasemen: baris yang naik peringkat bertukar tempat lewat translateY dan sorotan singkat.
export const STANDINGS_SWAP = {
  rowHeightPx: 64,
  moveMs: 420,
  staggerMs: 80,
  climberScalePeak: 1.03,
  highlightMs: 600,
  curve: 'outCubic' as CurveName,
  startDelayMs: 900,
} as const;

// Satu banner hasil ronde: teks, durasi masuk, dan penanda getar.
export interface ResultBanner {
  readonly label: string;
  readonly preset: 'pop' | 'fadeUp' | 'slideIn';
  readonly durationMs: number;
  readonly bounceScale: number;
  readonly haptic: boolean;
  readonly confetti: boolean;
}

// Banner "Yes, bener!", "Oops, belum tepat", dan "Time's Up!". Nada salah lembut, tanpa goyang.
export const RESULT_BANNERS = {
  correct: {
    label: 'Yes, bener!',
    preset: 'pop',
    durationMs: 320,
    bounceScale: 1.08,
    haptic: true,
    confetti: false,
  },
  wrong: {
    label: 'Oops, belum tepat',
    preset: 'fadeUp',
    durationMs: 280,
    bounceScale: 1,
    haptic: false,
    confetti: false,
  },
  timeUp: {
    label: "Time's Up!",
    preset: 'slideIn',
    durationMs: 300,
    bounceScale: 1.04,
    haptic: false,
    confetti: false,
  },
} as const satisfies Record<string, ResultBanner>;

// Nama banner hasil ronde yang tersedia.
export type ResultBannerName = keyof typeof RESULT_BANNERS;

// Kartu jawaban: pantulan kecil saat terpilih dan peredupan kartu lain, sesuai bagian 10.5.
export const ANSWER_CARD_MOTION = {
  pressScale: 0.97,
  pressMs: 150,
  selectedBounceScale: 1.03,
  selectedBounceMs: 220,
  dimOpacity: 0.5,
  correctPopScale: 1.04,
  correctPopMs: 260,
  wrongSettleMs: 200,
} as const;

// Kenaikan skor kecil pada klasemen setelah ronde selesai: baris masuk berurutan.
export const STANDINGS_ENTER = {
  staggerMs: 90,
  durationMs: 300,
  translateYFrom: 14,
} as const;

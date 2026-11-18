import type { MascotPose, ModeId, Range } from './types';

// Jeda kedipan acak dalam milidetik, minimal 3 detik sesuai bagian 10.6.
export const BLINK_INTERVAL_MS: Range = [3000, 6000];

// Lama satu kedipan: tutup lalu buka.
export const BLINK_DURATION_MS = 140;

// Skala vertikal mata saat tertutup penuh.
export const BLINK_CLOSED_SCALE_Y = 0.1;

// Jeda sebelum kedipan pertama setelah maskot tampil.
export const BLINK_FIRST_DELAY_MS = 1200;

// Parameter gerak idle satu pose, semuanya transform. Nol berarti elemen diam.
export interface IdleSpec {
  readonly swayDeg: number;
  readonly swayPeriodMs: number;
  readonly breathScaleY: number;
  readonly breathPeriodMs: number;
  readonly tailWagDeg: number;
  readonly tailWagPeriodMs: number;
  readonly waveDeg: number;
  readonly wavePeriodMs: number;
  readonly waveCycles: number;
  readonly blink: boolean;
}

// Loop idle per pose: ayun badan, napas, ekor, lambai tangan, dan kedip.
export const MASCOT_IDLE = {
  GREETING: {
    swayDeg: 2.5,
    swayPeriodMs: 3200,
    breathScaleY: 0.012,
    breathPeriodMs: 2800,
    tailWagDeg: 9,
    tailWagPeriodMs: 1400,
    waveDeg: 22,
    wavePeriodMs: 620,
    waveCycles: 3,
    blink: true,
  },
  HAPPY: {
    swayDeg: 3,
    swayPeriodMs: 2400,
    breathScaleY: 0.015,
    breathPeriodMs: 2200,
    tailWagDeg: 14,
    tailWagPeriodMs: 900,
    waveDeg: 12,
    wavePeriodMs: 700,
    waveCycles: 2,
    blink: true,
  },
  THINKING: {
    swayDeg: 2,
    swayPeriodMs: 3600,
    breathScaleY: 0.01,
    breathPeriodMs: 3000,
    tailWagDeg: 4,
    tailWagPeriodMs: 2600,
    waveDeg: 0,
    wavePeriodMs: 0,
    waveCycles: 0,
    blink: true,
  },
  SURPRISED_SOFT: {
    swayDeg: 1.2,
    swayPeriodMs: 2800,
    breathScaleY: 0.008,
    breathPeriodMs: 2600,
    tailWagDeg: 3,
    tailWagPeriodMs: 2200,
    waveDeg: 0,
    wavePeriodMs: 0,
    waveCycles: 0,
    blink: true,
  },
  SLEEPING: {
    swayDeg: 0,
    swayPeriodMs: 0,
    breathScaleY: 0.025,
    breathPeriodMs: 3800,
    tailWagDeg: 0,
    tailWagPeriodMs: 0,
    waveDeg: 0,
    wavePeriodMs: 0,
    waveCycles: 0,
    blink: false,
  },
} as const satisfies Record<MascotPose, IdleSpec>;

// Parameter masuk satu pose: durasi, skala awal, geser awal, lama crossfade, dan kurva.
export interface PoseEnterSpec {
  readonly durationMs: number;
  readonly scaleFrom: number;
  readonly translateYFrom: number;
  readonly crossfadeMs: number;
  readonly curve: 'outBack' | 'outCubic' | 'sine';
}

// Transisi masuk ke tiap pose. Pose lama memudar selama crossfadeMs.
export const MASCOT_POSE_ENTER = {
  GREETING: {
    durationMs: 420,
    scaleFrom: 0.85,
    translateYFrom: 24,
    crossfadeMs: 180,
    curve: 'outBack',
  },
  HAPPY: {
    durationMs: 320,
    scaleFrom: 0.9,
    translateYFrom: 10,
    crossfadeMs: 160,
    curve: 'outBack',
  },
  THINKING: {
    durationMs: 260,
    scaleFrom: 0.97,
    translateYFrom: 4,
    crossfadeMs: 200,
    curve: 'outCubic',
  },
  SURPRISED_SOFT: {
    durationMs: 240,
    scaleFrom: 1.06,
    translateYFrom: -4,
    crossfadeMs: 150,
    curve: 'outCubic',
  },
  SLEEPING: { durationMs: 600, scaleFrom: 1, translateYFrom: 6, crossfadeMs: 360, curve: 'sine' },
} as const satisfies Record<MascotPose, PoseEnterSpec>;

// Hentakan sekali saat pose berganti pada maskot yang sama.
export const MASCOT_POSE_CHANGE_BOUNCE = {
  scalePeak: 1.06,
  upMs: 120,
  settleMs: 200,
} as const;

// Keadaan aplikasi yang memilih pose maskot.
export type MascotState =
  | 'login'
  | 'onboarding'
  | 'loading'
  | 'serverWaking'
  | 'reconnecting'
  | 'waiting'
  | 'partnerAway'
  | 'correct'
  | 'match'
  | 'win'
  | 'wrong'
  | 'timeUp'
  | 'error'
  | 'offline'
  | 'galleryEmpty';

// Pemetaan keadaan ke pose sesuai bagian 10.6.
export const MASCOT_STATE_POSE = {
  login: 'GREETING',
  onboarding: 'GREETING',
  loading: 'THINKING',
  serverWaking: 'THINKING',
  reconnecting: 'THINKING',
  waiting: 'THINKING',
  partnerAway: 'THINKING',
  correct: 'HAPPY',
  match: 'HAPPY',
  win: 'HAPPY',
  wrong: 'SURPRISED_SOFT',
  timeUp: 'SURPRISED_SOFT',
  error: 'SURPRISED_SOFT',
  offline: 'SLEEPING',
  galleryEmpty: 'SLEEPING',
} as const satisfies Record<MascotState, MascotPose>;

// Mode berpasangan yang menampilkan Kavi di samping Kuvi.
export const KAVI_PAIR_MODES: readonly ModeId[] = [
  'knowYourPartner',
  'heartToHeart',
  'thisOrThat',
  'doodleDate',
];

// Kemunculan Kavi: tertunda, geser dari kanan, ayun berlawanan fase dengan Kuvi.
export const KAVI_ENTRANCE = {
  delayMs: 160,
  translateXFrom: 28,
  durationMs: 360,
  swayPhaseOffset: 0.5,
  blinkOffsetMs: 900,
} as const;

// Lite Mode: maskot diam, tanpa kedip dan tanpa transisi pose.
export const MASCOT_LITE = {
  animated: false,
  poseChangeMs: 0,
  blink: false,
} as const;

// Gelembung ucapan tiga titik di samping maskot saat menunggu.
export const MASCOT_SPEECH_BUBBLE = {
  popInMs: 260,
  scaleFrom: 0.7,
  dotPeriodMs: 1200,
  dotStaggerMs: 200,
  dotRiseY: 3,
  dotOpacityMin: 0.35,
  dotOpacityMax: 1,
} as const;

// Jumlah SVG maksimum per layar menurut anggaran bagian 19.2.
export const MASCOT_SVG_BUDGET = 12;

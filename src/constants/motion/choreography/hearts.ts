import type { ColorToken, CurveName, Range } from './types';

// Parameter satu semburan hati melayang: jumlah, ukuran, jalur, dan waktu.
export interface HeartFloatSpec {
  readonly count: number;
  readonly sizePx: Range;
  readonly riseDistancePx: Range;
  readonly driftXPx: Range;
  readonly wobbleDeg: number;
  readonly durationMs: Range;
  readonly staggerMs: number;
  readonly peakOpacity: number;
  readonly fadeInAt: number;
  readonly fadeOutAt: number;
  readonly scaleFrom: number;
  readonly scaleTo: number;
  readonly colors: readonly ColorToken[];
  readonly curve: CurveName;
}

// Hati naik di layar hero: pelan, jarang, hanya sebagai suasana.
export const HEARTS_HERO = {
  count: 5,
  sizePx: [14, 26],
  riseDistancePx: [220, 380],
  driftXPx: [-28, 28],
  wobbleDeg: 8,
  durationMs: [4200, 6200],
  staggerMs: 900,
  peakOpacity: 0.85,
  fadeInAt: 0.15,
  fadeOutAt: 0.7,
  scaleFrom: 0.6,
  scaleTo: 1,
  colors: ['pink-400', 'pink-300', 'pink-500'],
  curve: 'sine',
} as const satisfies HeartFloatSpec;

// Hati naik saat "It's a Match!" muncul: lebih rapat dan lebih cepat.
export const HEARTS_MATCH = {
  count: 8,
  sizePx: [16, 30],
  riseDistancePx: [160, 300],
  driftXPx: [-40, 40],
  wobbleDeg: 12,
  durationMs: [1400, 2200],
  staggerMs: 120,
  peakOpacity: 1,
  fadeInAt: 0.1,
  fadeOutAt: 0.65,
  scaleFrom: 0.4,
  scaleTo: 1.1,
  colors: ['pink-400', 'pink-500', 'pink-200'],
  curve: 'outCubic',
} as const satisfies HeartFloatSpec;

// Hati kecil naik dari ikon nyawa saat nyawa bertambah atau berkurang.
export const HEARTS_LIFE = {
  count: 3,
  sizePx: [10, 14],
  riseDistancePx: [36, 60],
  driftXPx: [-10, 10],
  wobbleDeg: 6,
  durationMs: [700, 900],
  staggerMs: 90,
  peakOpacity: 1,
  fadeInAt: 0.1,
  fadeOutAt: 0.5,
  scaleFrom: 0.7,
  scaleTo: 1,
  colors: ['pink-500', 'pink-300'],
  curve: 'outCubic',
} as const satisfies HeartFloatSpec;

// Ikon nyawa hilang: hati mengecil lalu memudar, tanpa goyang keras.
export const HEART_LIFE_LOST = {
  shrinkMs: 260,
  scaleTo: 0.6,
  opacityTo: 0.35,
  shakeXPx: 3,
  shakeCycles: 2,
} as const;

// Hati nyawa pulih: pop kecil dengan overshoot.
export const HEART_LIFE_GAINED = {
  popMs: 320,
  scalePeak: 1.35,
  settleMs: 180,
} as const;

// Jumlah hati maksimum yang boleh hidup serentak pada satu layar.
export const HEARTS_MAX_ACTIVE = 8;

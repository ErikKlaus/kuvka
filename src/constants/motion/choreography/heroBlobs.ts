import type { ColorToken, CurveName } from './types';

// Satu blob latar hero: ukuran relatif, posisi, drift, periode, dan fase.
export interface HeroBlobSpec {
  readonly color: ColorToken;
  readonly diameterRatio: number;
  readonly anchorX: number;
  readonly anchorY: number;
  readonly driftXPx: number;
  readonly driftYPx: number;
  readonly scaleAmplitude: number;
  readonly periodMs: number;
  readonly phase: number;
  readonly curve: CurveName;
}

// Tiga blob drift lambat di atas latar pink-200. Fase berbeda agar tidak serempak.
export const HERO_BLOBS = [
  {
    color: 'pink-300',
    diameterRatio: 1.1,
    anchorX: -0.2,
    anchorY: -0.1,
    driftXPx: 18,
    driftYPx: 24,
    scaleAmplitude: 0.04,
    periodMs: 14000,
    phase: 0,
    curve: 'sine',
  },
  {
    color: 'pink-300',
    diameterRatio: 0.8,
    anchorX: 0.7,
    anchorY: 0.25,
    driftXPx: -22,
    driftYPx: 16,
    scaleAmplitude: 0.05,
    periodMs: 17000,
    phase: 0.33,
    curve: 'sine',
  },
  {
    color: 'pink-300',
    diameterRatio: 0.65,
    anchorX: 0.1,
    anchorY: 0.55,
    driftXPx: 14,
    driftYPx: -20,
    scaleAmplitude: 0.035,
    periodMs: 20000,
    phase: 0.66,
    curve: 'sine',
  },
] as const satisfies readonly HeroBlobSpec[];

// Lingkaran pink-50 di belakang maskot agar tidak menyatu dengan latar hero.
export const HERO_MASCOT_HALO = {
  color: 'pink-50',
  diameterRatio: 0.78,
  breathScale: 0.025,
  periodMs: 5200,
  enterMs: 520,
  enterDelayMs: 120,
} as const;

// Satu dekorasi tepi bawah: daun atau bunga yang berayun dari pangkalnya.
export interface EdgeDecorSpec {
  readonly kind: 'leaf' | 'flower';
  readonly color: ColorToken;
  readonly anchorX: number;
  readonly sizePx: number;
  readonly swayDeg: number;
  readonly periodMs: number;
  readonly phase: number;
}

// Daun mint-300 dan bunga butter-300 di tepi bawah layar hero.
export const HERO_EDGE_DECOR = [
  {
    kind: 'leaf',
    color: 'mint-300',
    anchorX: 0.04,
    sizePx: 56,
    swayDeg: 3,
    periodMs: 5200,
    phase: 0,
  },
  {
    kind: 'flower',
    color: 'butter-300',
    anchorX: 0.2,
    sizePx: 36,
    swayDeg: 5,
    periodMs: 4400,
    phase: 0.2,
  },
  {
    kind: 'leaf',
    color: 'mint-300',
    anchorX: 0.82,
    sizePx: 60,
    swayDeg: -3,
    periodMs: 5600,
    phase: 0.5,
  },
  {
    kind: 'flower',
    color: 'butter-300',
    anchorX: 0.94,
    sizePx: 40,
    swayDeg: -5,
    periodMs: 4800,
    phase: 0.7,
  },
] as const satisfies readonly EdgeDecorSpec[];

// Dekorasi tumbuh dari bawah saat layar hero masuk.
export const HERO_EDGE_DECOR_ENTER = {
  translateYFrom: 48,
  durationMs: 520,
  staggerMs: 90,
  delayMs: 240,
  curve: 'outBack',
} as const;

// Lite Mode mengganti blob dan dekorasi bergerak dengan bentuk diam.
export const HERO_LITE = { animated: false } as const;

import type { ColorToken, CurveName, ModeId, ShapeKind, TransformKeyframe } from './types';

// Identitas tetap satu shape buddy: bentuk dan warna dari bagian 10.6.
export interface BuddyIdentity {
  readonly shape: ShapeKind;
  readonly color: ColorToken;
}

// Pemetaan mode ke shape buddy dan warna tetapnya.
export const BUDDY_IDENTITY = {
  speedBattle: { shape: 'circle', color: 'butter-300' },
  survival: { shape: 'roundedSquare', color: 'mint-300' },
  tagTeam: { shape: 'capsule', color: 'periwinkle-300' },
  knowYourPartner: { shape: 'petal', color: 'lavender-200' },
  heartToHeart: { shape: 'heart', color: 'pink-400' },
  thisOrThat: { shape: 'diamond', color: 'pink-300' },
  doodleDate: { shape: 'tiltedSquare', color: 'butter-300' },
  arcadeRush: { shape: 'triangle', color: 'periwinkle-300' },
} as const satisfies Record<ModeId, BuddyIdentity>;

// Loop idle satu buddy: keyframe transform berulang, periode, dan kurva.
export interface BuddyIdle {
  readonly periodMs: number;
  readonly curve: CurveName;
  readonly keyframes: readonly TransformKeyframe[];
}

// Gerak idle khas tiap bentuk. Keyframe: [posisi, x, y, rotasi, skalaX, skalaY].
export const BUDDY_IDLE = {
  speedBattle: {
    periodMs: 1100,
    curve: 'bounce',
    keyframes: [
      [0, 0, 0, 0, 1.06, 0.94],
      [0.5, 0, -8, 0, 0.96, 1.05],
      [1, 0, 0, 0, 1.06, 0.94],
    ],
  },
  survival: {
    periodMs: 2000,
    curve: 'sine',
    keyframes: [
      [0, -2, 0, -4, 1, 1],
      [0.5, 2, 0, 4, 1, 1],
      [1, -2, 0, -4, 1, 1],
    ],
  },
  tagTeam: {
    periodMs: 2600,
    curve: 'sine',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [0.5, 0, 0, 0, 1.08, 0.94],
      [1, 0, 0, 0, 1, 1],
    ],
  },
  knowYourPartner: {
    periodMs: 9000,
    curve: 'linear',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [1, 0, 0, 360, 1, 1],
    ],
  },
  heartToHeart: {
    periodMs: 1200,
    curve: 'outCubic',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [0.18, 0, 0, 0, 1.1, 1.1],
      [0.32, 0, 0, 0, 1, 1],
      [0.46, 0, 0, 0, 1.07, 1.07],
      [1, 0, 0, 0, 1, 1],
    ],
  },
  thisOrThat: {
    periodMs: 2400,
    curve: 'sine',
    keyframes: [
      [0, 0, 0, -8, 1, 1],
      [0.5, 0, -2, 8, 1, 1],
      [1, 0, 0, -8, 1, 1],
    ],
  },
  doodleDate: {
    periodMs: 1800,
    curve: 'outCubic',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [0.12, 0, 3, -6, 1, 1],
      [0.24, 0, 0, 0, 1, 1],
      [0.36, 0, 3, -6, 1, 1],
      [0.48, 0, 0, 0, 1, 1],
      [1, 0, 0, 0, 1, 1],
    ],
  },
  arcadeRush: {
    periodMs: 1500,
    curve: 'bounce',
    keyframes: [
      [0, 0, 0, 0, 1.08, 0.92],
      [0.4, 0, -14, 0, 0.94, 1.08],
      [0.7, 0, 0, 0, 1.1, 0.9],
      [1, 0, 0, 0, 1.08, 0.92],
    ],
  },
} as const satisfies Record<ModeId, BuddyIdle>;

// Kedip mata buddy: jeda acak minimal 3 detik, mata dua titik menutup sebentar.
export const BUDDY_BLINK = {
  intervalMs: [3000, 6000],
  durationMs: 120,
  closedScaleY: 0.1,
} as const;

// Selisih fase antarbuddy pada kisi agar tidak bergerak serempak, dalam milidetik per indeks.
export const BUDDY_PHASE_STAGGER_MS = 230;

// Reaksi buddy terhadap interaksi: durasi dan keyframe transform sekali jalan.
export interface BuddyReaction {
  readonly durationMs: number;
  readonly curve: CurveName;
  readonly keyframes: readonly TransformKeyframe[];
}

// Reaksi seragam untuk semua buddy saat dipilih, ditekan, dan menang.
export const BUDDY_REACTIONS = {
  pressed: {
    durationMs: 150,
    curve: 'outCubic',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [1, 0, 0, 0, 0.94, 0.94],
    ],
  },
  selected: {
    durationMs: 380,
    curve: 'outBack',
    keyframes: [
      [0, 0, 0, 0, 0.94, 0.94],
      [0.45, 0, -6, 0, 1.12, 1.12],
      [1, 0, 0, 0, 1, 1],
    ],
  },
  won: {
    durationMs: 900,
    curve: 'bounce',
    keyframes: [
      [0, 0, 0, 0, 1, 1],
      [0.2, 0, -16, -10, 1.1, 1.1],
      [0.4, 0, 0, 0, 1, 1],
      [0.6, 0, -12, 10, 1.1, 1.1],
      [0.8, 0, 0, 0, 1, 1],
      [1, 0, 0, 0, 1, 1],
    ],
  },
} as const satisfies Record<string, BuddyReaction>;

// Jenis reaksi buddy yang tersedia.
export type BuddyReactionName = keyof typeof BUDDY_REACTIONS;

// Buddy yang tidak dipilih meredup halus saat satu kartu terpilih.
export const BUDDY_UNSELECTED_OPACITY = 0.5;

// Lite Mode: buddy diam dan tanpa kedip.
export const BUDDY_LITE = { animated: false, blink: false } as const;

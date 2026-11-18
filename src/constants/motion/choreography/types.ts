// Nama token warna dari bagian 10.2, bukan nilai heksadesimal.
export type ColorToken =
  | 'pink-50'
  | 'pink-100'
  | 'pink-200'
  | 'pink-300'
  | 'pink-400'
  | 'pink-500'
  | 'plum-900'
  | 'plum-600'
  | 'cream'
  | 'periwinkle-300'
  | 'butter-300'
  | 'mint-300'
  | 'lavender-200'
  | 'success';

// Lima pose maskot Kuvi dan Kavi.
export type MascotPose = 'GREETING' | 'HAPPY' | 'THINKING' | 'SURPRISED_SOFT' | 'SLEEPING';

// Delapan mode permainan yang masing-masing memiliki satu shape buddy.
export type ModeId =
  | 'speedBattle'
  | 'survival'
  | 'tagTeam'
  | 'knowYourPartner'
  | 'heartToHeart'
  | 'thisOrThat'
  | 'doodleDate'
  | 'arcadeRush';

// Delapan bentuk dasar shape buddy.
export type ShapeKind =
  | 'circle'
  | 'roundedSquare'
  | 'capsule'
  | 'petal'
  | 'heart'
  | 'diamond'
  | 'tiltedSquare'
  | 'triangle';

// Bentuk partikel confetti.
export type ConfettiShape = 'circle' | 'roundedSquare' | 'heart';

// Nama preset confetti yang tersedia.
export type ConfettiPresetName =
  'MATCH' | 'WINNER' | 'PERFECT_SYNC' | 'NEW_HIGH_SCORE' | 'LEVEL_UP';

// Preset masuk elemen layar.
export type EntrancePreset = 'fadeUp' | 'pop' | 'slideIn' | 'none';

// Nama kurva waktu simbolis yang dipetakan komponen ke easing Reanimated.
export type CurveName = 'sine' | 'outCubic' | 'outBack' | 'inOutQuad' | 'linear' | 'bounce';

// Rentang acak dengan nilai minimum dan maksimum.
export type Range = readonly [min: number, max: number];

// Satu keyframe transform: posisi relatif 0 sampai 1, geser x, geser y, rotasi, skala x, skala y.
export type TransformKeyframe = readonly [
  at: number,
  translateX: number,
  translateY: number,
  rotateDeg: number,
  scaleX: number,
  scaleY: number,
];

// Satu langkah koreografi berurutan dengan jeda, durasi, dan preset masuk.
export interface TimedStep {
  readonly id: string;
  readonly delayMs: number;
  readonly durationMs: number;
  readonly preset: EntrancePreset;
}

// Langkah koreografi yang boleh memicu confetti atau getar.
export interface CueStep extends TimedStep {
  readonly confetti?: ConfettiPresetName;
  readonly haptic?: boolean;
}

// Jenis getar yang dipicu oleh penanda boolean.
export type HapticKind = 'light' | 'success' | 'soft';

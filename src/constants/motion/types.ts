// Kurva cubic-bezier sebagai tuple [x1, y1, x2, y2]
export type Bezier = readonly [number, number, number, number];

// Konfigurasi spring Reanimated dalam data murni
export type SpringConfig = {
  readonly damping: number;
  readonly stiffness: number;
  readonly mass: number;
  readonly overshootClamping: boolean;
};

// Properti yang boleh dianimasikan, hanya transform dan opacity
export const ANIMATABLE_PROPERTIES = [
  'opacity',
  'translateX',
  'translateY',
  'scale',
  'scaleX',
  'scaleY',
  'rotate',
] as const;

// Nama properti animasi yang diizinkan
export type AnimatableProperty = (typeof ANIMATABLE_PROPERTIES)[number];

// Kumpulan nilai properti animasi, rotate dalam derajat
export type MotionValues = Partial<Record<AnimatableProperty, number>>;

// Satu langkah keyframe, at bernilai 0 sampai 1
export type KeyframeStep = {
  readonly at: number;
  readonly values: MotionValues;
};

// Kelompok gerak, dipakai Lite Mode dan kurangi gerak untuk menentukan nasib preset
export const MOTION_GROUPS = [
  'feedback',
  'bounce',
  'confetti',
  'mascot',
  'transition',
  'overlay',
  'loop',
  'timer',
  'counter',
] as const;

// Nama kelompok gerak
export type MotionGroup = (typeof MOTION_GROUPS)[number];

// Mode gerak aplikasi
export type MotionMode = 'full' | 'lite' | 'reduced';

// Preset animasi data murni, tanpa ketergantungan Reanimated
export type MotionPreset = {
  readonly group: MotionGroup;
  readonly from?: MotionValues;
  readonly to?: MotionValues;
  readonly duration: number;
  readonly delay?: number;
  readonly easing?: Bezier;
  readonly spring?: SpringConfig;
  readonly keyframes?: readonly KeyframeStep[];
  readonly repeat?: number;
  readonly reverse?: boolean;
};

// Konfigurasi timing siap pakai withTiming
export type TimingConfig = {
  readonly duration: number;
  readonly easingBezier: Bezier;
};

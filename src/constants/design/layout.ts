import { Palette } from '@/constants/theme';

import { ExtraColors } from './extraColors';

// Area sentuh minimum 48 dan jarak antaropsi minimum 12, bagian 10.3
export const MinTouchTarget = 48;
export const MinOptionGap = 12;

// Lebar layar yang didukung 320 sampai 430, basis 360, kanvas desain 390 kali 844
export const ScreenWidth = {
  min: 320,
  base: 360,
  designCanvas: 390,
  max: 430,
} as const;

export type ScreenWidthName = keyof typeof ScreenWidth;
export type ScreenWidthValue = (typeof ScreenWidth)[ScreenWidthName];

export const DesignCanvas = {
  width: 390,
  height: 844,
} as const;

// Lebar maksimum isi agar tetap terbaca pada layar lebih lebar dari 430
export const MaxContentWidth = ScreenWidth.max;

// Tinggi bilah atas dan bawah memakai target sentuh minimum ditambah padding layar
export const BarHeight = {
  top: MinTouchTarget,
  bottomAction: 56,
} as const;

export type BarHeightName = keyof typeof BarHeight;
export type BarHeightValue = (typeof BarHeight)[BarHeightName];

// Area aman bawaan bila hook area aman belum tersedia, satuan dp
export const SafeAreaFallback = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
} as const;

export type SafeAreaFallbackName = keyof typeof SafeAreaFallback;

// Tingkat z-index berlapis dari belakang ke depan
export const ZIndex = {
  base: 0,
  blob: 1,
  content: 2,
  mascot: 3,
  stickyBar: 10,
  hud: 20,
  banner: 30,
  sheetBackdrop: 40,
  sheet: 50,
  dialog: 60,
  toast: 70,
} as const;

export type ZIndexName = keyof typeof ZIndex;
export type ZIndexValue = (typeof ZIndex)[ZIndexName];

export type HeroBlobSpec = {
  readonly size: number;
  readonly color: string;
  readonly left?: number;
  readonly right?: number;
  readonly top?: number;
  readonly bottom?: number;
};

// Blob latar layar hero. Dua sampai tiga lingkaran bernada lebih pekat, posisi merujuk kanvas desain
export const HeroBlobs = {
  login: [
    { size: 300, color: ExtraColors.heroBlob, left: -120, top: -90 },
    { size: 200, color: ExtraColors.heroBlob, right: -80, top: 190 },
  ],
  finalResult: [
    { size: 280, color: ExtraColors.heroBlob, right: -110, top: -90 },
    { size: 200, color: ExtraColors.heroBlob, left: -90, top: 220 },
  ],
  countdown: [
    { size: 320, color: ExtraColors.heroBlob, left: -130, top: -100 },
    { size: 240, color: ExtraColors.heroBlob, right: -100, bottom: 80 },
  ],
  homeCard: [{ size: 170, color: ExtraColors.heroBlob, right: -40, top: -50 }],
} as const satisfies Record<string, readonly HeroBlobSpec[]>;

export type HeroBlobSetName = keyof typeof HeroBlobs;

export const HeroBlobCount = {
  min: 2,
  max: 3,
} as const;

// Latar layar hero memakai pink-200, layar lain pink-50, bagian 10.6
export const ScreenBackground = {
  hero: Palette['pink-200'],
  standard: Palette['pink-50'],
  sheetBackdrop: Palette['pink-200'],
} as const;

export type ScreenBackgroundName = keyof typeof ScreenBackground;
export type ScreenBackgroundValue = (typeof ScreenBackground)[ScreenBackgroundName];

// Bukit hijau di tepi bawah layar login dan dekorasi daun, bagian 10.6
export const HeroHill = {
  height: 200,
  curveRadius: 70,
  color: Palette['mint-300'],
} as const;

export type HeroHillName = keyof typeof HeroHill;

// Lingkaran pink-50 di belakang maskot pada layar hero agar tidak menyatu dengan latar
export const MascotBackdrop = {
  loginDiameter: 260,
  resultDiameter: 170,
  color: Palette['pink-50'],
} as const;

export type MascotBackdropName = keyof typeof MascotBackdrop;

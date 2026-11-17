import { Palette } from '@/constants/theme';

import { ExtraColors } from './extraColors';

// Tinggi bayangan bawah padat tombol, bagian 10.2 dan 10.5
export const SolidShadowOffset = {
  button: 5,
  card: 4,
  thisOrThat: 6,
} as const;

export type SolidShadowOffsetName = keyof typeof SolidShadowOffset;
export type SolidShadowOffsetValue = (typeof SolidShadowOffset)[SolidShadowOffsetName];

// Warna bayangan padat per varian tombol. Primer pink-500, sekunder pink-200, periwinkle 98A4F5
export const SolidShadowColor = {
  primary: Palette['pink-500'],
  secondary: Palette['pink-200'],
  periwinkle: ExtraColors.periwinkleShadow,
  heroMint: ExtraColors.mintShadow,
  card: Palette['pink-200'],
} as const;

export type SolidShadowColorName = keyof typeof SolidShadowColor;
export type SolidShadowColorValue = (typeof SolidShadowColor)[SolidShadowColorName];

export type SolidShadowSpec = {
  readonly offset: number;
  readonly color: string;
};

// Spesifikasi bayangan padat per varian. Dirender sebagai satu View berwarna di belakang tombol
export const SolidShadows = {
  primary: { offset: SolidShadowOffset.button, color: SolidShadowColor.primary },
  secondary: { offset: SolidShadowOffset.button, color: SolidShadowColor.secondary },
  periwinkle: { offset: SolidShadowOffset.button, color: SolidShadowColor.periwinkle },
  heroLight: { offset: SolidShadowOffset.button, color: SolidShadowColor.heroMint },
  card: { offset: SolidShadowOffset.card, color: SolidShadowColor.card },
  thisOrThat: { offset: SolidShadowOffset.thisOrThat, color: SolidShadowColor.periwinkle },
} as const satisfies Record<string, SolidShadowSpec>;

export type SolidShadowName = keyof typeof SolidShadows;
export type SolidShadowValue = (typeof SolidShadows)[SolidShadowName];

// Gaya View bayangan di belakang tombol: digeser ke bawah, tanpa blur dan tanpa elevation
export function solidShadowStyle(spec: SolidShadowSpec): {
  readonly position: 'absolute';
  readonly top: number;
  readonly left: 0;
  readonly right: 0;
  readonly bottom: number;
  readonly backgroundColor: string;
} {
  return {
    position: 'absolute',
    top: spec.offset,
    left: 0,
    right: 0,
    bottom: -spec.offset,
    backgroundColor: spec.color,
  };
}

// Jarak turun tombol saat ditekan agar menutup bayangan padat, lewat transform translateY
export function pressedTranslateY(spec: SolidShadowSpec): number {
  return spec.offset;
}

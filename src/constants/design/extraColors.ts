// Warna di luar Palet yang disebut dokumen atau kanvas desain. Satu-satunya tempat heksadesimal tambahan
export const ExtraColors = {
  white: '#FFFFFF',
  dashedBorder: '#C9A9B8',
  correctBackground: '#D9F5EA',
  periwinkleShadow: '#98A4F5',
  mintShadow: '#8FDCC0',
  heroBlob: '#FFC2D8',
  mascotHead: '#FFC9DD',
  kaviHead: '#D3D9FF',
  strokeOrange: '#F59E0B',
  strokeGreen: '#34B27B',
  strokeBlue: '#5B8DEF',
  strokeBrown: '#92400E',
} as const;

export type ExtraColorName = keyof typeof ExtraColors;
export type ExtraColorValue = (typeof ExtraColors)[ExtraColorName];

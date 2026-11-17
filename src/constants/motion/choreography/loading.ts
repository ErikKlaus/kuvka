import type { CurveName } from './types';

// Tiga titik memuat: tiap titik naik sedikit dan menebal bergantian.
export const LOADING_DOTS = {
  count: 3,
  periodMs: 1100,
  staggerMs: 160,
  riseYPx: 4,
  opacityMin: 0.35,
  opacityMax: 1,
  scaleMax: 1.15,
  curve: 'sine' as CurveName,
} as const;

// Bilah memuat N1 "Lagi nyiapin game kamu…": penanda geser mondar-mandir lewat scaleX dan translateX.
export const LOADING_BAR = {
  message: 'Lagi nyiapin game kamu…',
  trackScaleXMin: 0.25,
  trackScaleXMax: 0.45,
  sweepMs: 1600,
  curve: 'inOutQuad' as CurveName,
  messageFadeMs: 320,
  hintDelayMs: 4000,
  hintFadeMs: 400,
} as const;

// Gelembung ucapan tiga titik maskot saat menunggu pemain.
export const LOADING_SPEECH_BUBBLE = {
  popMs: 260,
  scaleFrom: 0.7,
  dotPeriodMs: 1200,
  dotStaggerMs: 200,
  dotOpacityMin: 0.35,
  dotOpacityMax: 1,
  dotRiseYPx: 3,
} as const;

// Skeleton: opacity berdenyut lembut, tanpa gradien bergerak.
export const LOADING_SKELETON = {
  opacityMin: 0.55,
  opacityMax: 1,
  periodMs: 1200,
  staggerMs: 100,
  curve: 'sine' as CurveName,
} as const;

// Spinner tombol: tiga titik kecil dan penolakan tekan kedua saat memuat.
export const LOADING_BUTTON = {
  dotCount: 3,
  dotPeriodMs: 900,
  dotStaggerMs: 140,
  dotOpacityMin: 0.3,
  labelFadeMs: 160,
  rejectSecondPress: true,
} as const;

// Lite Mode: tiga titik diganti satu teks diam, bilah dan skeleton tanpa gerak.
export const LOADING_LITE = { animated: false, staticLabel: '…' } as const;

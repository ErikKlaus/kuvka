import type { ColorToken, CurveName } from './types';

// Efek tangkap hati merah muda "+10": pop kecil dan teks melayang naik.
export const CATCH_PINK = {
  popScalePeak: 1.25,
  popMs: 180,
  floatTextRisePx: 28,
  floatTextMs: 520,
  floatTextColor: 'plum-900' as ColorToken,
  burstColor: 'pink-300' as ColorToken,
  burstScaleTo: 1.6,
  burstMs: 260,
  curve: 'outCubic' as CurveName,
} as const;

// Efek hati emas "+50": kilau berputar dan cincin melebar, lebih lama dari hati biasa.
export const CATCH_GOLD = {
  popScalePeak: 1.45,
  popMs: 240,
  sparkleCount: 4,
  sparkleColor: 'butter-300' as ColorToken,
  sparkleRiseMs: 520,
  sparkleSpinDeg: 90,
  ringScaleTo: 2,
  ringMs: 380,
  floatTextRisePx: 36,
  floatTextMs: 640,
  curve: 'outBack' as CurveName,
} as const;

// Efek hati retak: keranjang bergetar horizontal dan hati memudar, nada lembut.
export const CATCH_CRACKED = {
  shakeXPx: 4,
  shakeCycles: 3,
  shakeMs: 240,
  fadeMs: 280,
  basketDimOpacity: 0.75,
  floatTextRisePx: 20,
  floatTextMs: 480,
} as const;

// Hati terlewat: memudar sambil jatuh keluar kanvas tanpa efek keras.
export const CATCH_MISSED = {
  fadeMs: 220,
  comboResetFadeMs: 200,
} as const;

// Kilat combo saat pengali naik ke x2 atau x3.
export const COMBO_FLASH = {
  x2: {
    label: 'Combo x2',
    scalePeak: 1.2,
    durationMs: 420,
    flashColor: 'butter-300' as ColorToken,
  },
  x3: { label: 'Combo x3', scalePeak: 1.35, durationMs: 520, flashColor: 'pink-400' as ColorToken },
  holdMs: 600,
  fadeMs: 240,
  hudPulseScale: 1.08,
} as const;

// Keranjang goyang kecil saat menangkap dan miring saat digeser, hanya transform.
export const BASKET_MOTION = {
  catchSquashScaleY: 0.9,
  catchSquashMs: 120,
  catchRecoverMs: 160,
  tiltDegMax: 8,
  tiltFollowMs: 120,
  wobbleDeg: 5,
  wobbleCycles: 2,
  wobbleMs: 300,
} as const;

// Benda jatuh memakai kolam objek tetap: tampil lewat transform, tanpa membuat objek baru.
export const FALLING_ITEM_VISUAL = {
  spinDegPerSec: 40,
  heartPulseScale: 1.05,
  heartPulsePeriodMs: 700,
  goldGlowOpacityMin: 0.5,
  goldGlowOpacityMax: 1,
  goldGlowPeriodMs: 600,
  entryOpacityMs: 120,
  recycleOnExit: true,
} as const;

// HUD: skor melonjak dan sisa waktu menipis di bawah 3 detik berdenyut halus.
export const HEART_CATCH_HUD = {
  scoreBumpScale: 1.12,
  scoreBumpMs: 160,
  lowTimePulseScale: 1.06,
  lowTimePulsePeriodMs: 600,
  opponentBoardBumpMs: 200,
  hintFadeOutMs: 400,
} as const;

// Lite Mode: tanpa kilau dan cincin, hanya angka skor berganti.
export const HEART_CATCH_LITE = {
  sparkle: false,
  flash: false,
  basketWobble: false,
  floatText: true,
} as const;

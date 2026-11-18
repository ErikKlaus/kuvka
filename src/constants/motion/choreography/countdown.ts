import type { CurveName } from './types';

// Satu langkah hitung mundur: label, waktu mulai, skala, dan penanda getar.
export interface CountdownStep {
  readonly label: string;
  readonly startMs: number;
  readonly durationMs: number;
  readonly scaleFrom: number;
  readonly scaleTo: number;
  readonly scaleOut: number;
  readonly opacityInMs: number;
  readonly opacityOutMs: number;
  readonly haptic: boolean;
  readonly curve: CurveName;
}

// Durasi total hitung mundur dari mesin status room, bagian 4.8.
export const COUNTDOWN_TOTAL_MS = 3000;

// Urutan "Get Ready!", 3, 2, 1, "Go!" dengan total tepat 3 detik. Go! menutup dan tidak menahan layar.
export const COUNTDOWN_STEPS = [
  {
    label: 'Get Ready!',
    startMs: 0,
    durationMs: 600,
    scaleFrom: 0.7,
    scaleTo: 1,
    scaleOut: 1.05,
    opacityInMs: 180,
    opacityOutMs: 140,
    haptic: false,
    curve: 'outBack',
  },
  {
    label: '3',
    startMs: 600,
    durationMs: 600,
    scaleFrom: 1.6,
    scaleTo: 1,
    scaleOut: 0.85,
    opacityInMs: 140,
    opacityOutMs: 160,
    haptic: true,
    curve: 'outCubic',
  },
  {
    label: '2',
    startMs: 1200,
    durationMs: 600,
    scaleFrom: 1.6,
    scaleTo: 1,
    scaleOut: 0.85,
    opacityInMs: 140,
    opacityOutMs: 160,
    haptic: true,
    curve: 'outCubic',
  },
  {
    label: '1',
    startMs: 1800,
    durationMs: 600,
    scaleFrom: 1.6,
    scaleTo: 1,
    scaleOut: 0.85,
    opacityInMs: 140,
    opacityOutMs: 160,
    haptic: true,
    curve: 'outCubic',
  },
  {
    label: 'Go!',
    startMs: 2400,
    durationMs: 600,
    scaleFrom: 0.5,
    scaleTo: 1.15,
    scaleOut: 1.4,
    opacityInMs: 120,
    opacityOutMs: 220,
    haptic: true,
    curve: 'outBack',
  },
] as const satisfies readonly CountdownStep[];

// Layar hero hitung mundur: maskot dan blob tampil, kartu tim masuk dari bawah.
export const COUNTDOWN_SCREEN = {
  teamCardsDelayMs: 200,
  teamCardsStaggerMs: 120,
  teamCardsDurationMs: 320,
  hintFadeMs: 260,
  mascotPulseScale: 1.04,
} as const;

// Lingkaran denyut di belakang angka pada tiap hitungan.
export const COUNTDOWN_RING = {
  scaleFrom: 0.8,
  scaleTo: 1.5,
  opacityFrom: 0.5,
  opacityTo: 0,
  durationMs: 520,
} as const;

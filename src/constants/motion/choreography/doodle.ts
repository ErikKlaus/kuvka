import type { CurveName } from './types';

// Bingkai kanvas muncul: skala dan opacity, lalu bilah alat naik dari bawah.
export const DOODLE_FRAME_ENTER = {
  scaleFrom: 0.94,
  durationMs: 320,
  curve: 'outBack' as CurveName,
  toolbarDelayMs: 160,
  toolbarRiseYPx: 20,
  toolbarDurationMs: 260,
  themeChipDelayMs: 60,
} as const;

// Goresan ink-in: ketebalan awal mengecil ke ukuran akhir dan opacity naik cepat, hanya transform dan opacity.
export const DOODLE_INK_IN = {
  opacityFrom: 0.4,
  opacityMs: 90,
  tipScaleFrom: 1.6,
  tipScaleMs: 140,
  curve: 'outCubic' as CurveName,
} as const;

// Undo menghapus goresan terakhir dengan pudar cepat. Clear memudarkan seluruh kanvas.
export const DOODLE_UNDO_CLEAR = {
  undoFadeMs: 140,
  undoButtonBounceScale: 0.92,
  clearFadeMs: 240,
  clearConfirmPopMs: 220,
  clearConfirmScaleFrom: 0.9,
} as const;

// Reveal dua gambar berdampingan: kiri geser dari kiri, kanan dari kanan, lalu reaksi.
export const DOODLE_REVEAL = {
  frameLeftDelayMs: 0,
  frameRightDelayMs: 160,
  slideXFromPx: 48,
  durationMs: 420,
  curve: 'outCubic' as CurveName,
  themeChipDelayMs: 80,
  reactionRowDelayMs: 700,
  reactionRowDurationMs: 300,
  savedChipDelayMs: 300,
} as const;

// Satu reaksi gambar: tombol pil memantul, simbol melayang, dan penanda getar.
export interface DoodleReactionMotion {
  readonly label: string;
  readonly popScale: number;
  readonly popMs: number;
  readonly floatRisePx: number;
  readonly floatMs: number;
  readonly haptic: boolean;
}

// Tiga reaksi: Cute! lembut, LOL bergoyang, Masterpiece paling besar.
export const DOODLE_REACTIONS = {
  cute: {
    label: 'Cute!',
    popScale: 1.12,
    popMs: 240,
    floatRisePx: 32,
    floatMs: 700,
    haptic: false,
  },
  lol: { label: 'LOL', popScale: 1.15, popMs: 260, floatRisePx: 36, floatMs: 760, haptic: false },
  masterpiece: {
    label: 'Masterpiece',
    popScale: 1.22,
    popMs: 300,
    floatRisePx: 44,
    floatMs: 900,
    haptic: true,
  },
} as const satisfies Record<string, DoodleReactionMotion>;

// Nama reaksi gambar yang tersedia.
export type DoodleReactionName = keyof typeof DOODLE_REACTIONS;

// LOL menggoyang tombol sedikit: rotasi bolak-balik beberapa siklus.
export const DOODLE_LOL_WIGGLE = { deg: 6, cycles: 3, durationMs: 360 } as const;

// Tombol warna dan kuas: pantulan kecil saat terpilih.
export const DOODLE_TOOL_SELECT = { popScale: 1.12, popMs: 160, ringMs: 120 } as const;

// Waktu menggambar menipis: bilah waktu hanya scaleX, angka diperbarui sekali per detik.
export const DOODLE_TIMER = { lowTimeSeconds: 5, pulseScale: 1.05, pulsePeriodMs: 700 } as const;

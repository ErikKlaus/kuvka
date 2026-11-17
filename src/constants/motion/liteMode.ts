import type { MotionGroup } from './types';

// Kelompok yang dimatikan Lite Mode per CLAUDE.md 19.4: confetti, pantulan, maskot, transisi layar
export const LITE_MODE_DISABLED: Readonly<Record<MotionGroup, boolean>> = {
  feedback: false,
  bounce: true,
  confetti: true,
  mascot: true,
  transition: true,
  overlay: false,
  loop: false,
  timer: false,
  counter: false,
};

// Daftar kunci kelompok yang mati di Lite Mode
export const LITE_MODE_DISABLED_GROUPS: readonly MotionGroup[] = (
  Object.keys(LITE_MODE_DISABLED) as MotionGroup[]
).filter((group) => LITE_MODE_DISABLED[group]);

// Batas frame per detik kanvas di Lite Mode
export const LITE_MODE_CANVAS_FPS = 30;

// Batas frame per detik kanvas di mode penuh
export const FULL_MODE_CANVAS_FPS = 60;

// Apakah kelompok gerak mati di Lite Mode
export function isDisabledInLite(group: MotionGroup): boolean {
  return LITE_MODE_DISABLED[group];
}

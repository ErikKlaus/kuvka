import type { Bezier } from './types';

// Kurva easing sebagai tuple cubic-bezier, tanpa ease-in-out bawaan
export const Easing = {
  standard: [0.4, 0, 0.2, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  bounceSoft: [0.34, 1.3, 0.64, 1],
  overshoot: [0.34, 1.56, 0.64, 1],
  elasticSoft: [0.3, 1.8, 0.5, 0.9],
  smooth: [0.32, 0.72, 0, 1],
  linear: [0, 0, 1, 1],
} as const satisfies Record<string, Bezier>;

// Nama kunci easing
export type EasingKey = keyof typeof Easing;

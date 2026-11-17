import type { SpringConfig } from './types';

// Konfigurasi spring untuk withSpring, tanpa overshoot kecuali disebut
export const Spring = {
  press: { damping: 20, stiffness: 400, mass: 0.6, overshootClamping: true },
  snappy: { damping: 18, stiffness: 320, mass: 0.7, overshootClamping: false },
  gentle: { damping: 22, stiffness: 140, mass: 1, overshootClamping: true },
  bouncy: { damping: 11, stiffness: 260, mass: 0.8, overshootClamping: false },
  wobbly: { damping: 8, stiffness: 180, mass: 0.9, overshootClamping: false },
  pop: { damping: 12, stiffness: 380, mass: 0.6, overshootClamping: false },
  sheet: { damping: 26, stiffness: 240, mass: 1, overshootClamping: true },
} as const satisfies Record<string, SpringConfig>;

// Nama kunci spring
export type SpringKey = keyof typeof Spring;

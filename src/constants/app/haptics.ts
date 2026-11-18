// Kekuatan getar yang dipakai, semuanya ringan.
export const HAPTIC_STRENGTHS = ['LIGHT', 'SOFT', 'SUCCESS', 'WARNING'] as const;

// Tipe kekuatan getar.
export type HapticStrength = (typeof HAPTIC_STRENGTHS)[number];

// Peta kejadian gim ke kekuatan getar.
export const HAPTIC_EVENTS = {
  lockedIn: 'LIGHT',
  correct: 'SUCCESS',
  wrong: 'SOFT',
  match: 'SUCCESS',
  countdownTick: 'LIGHT',
  win: 'SUCCESS',
} as const satisfies Record<string, HapticStrength>;

// Tipe kejadian getar.
export type HapticEvent = keyof typeof HAPTIC_EVENTS;

// Getar hanya berjalan bila pengaturan getar bernilai ON. O(1)
export function getHapticStrength(
  event: HapticEvent,
  hapticsSetting: 'ON' | 'OFF',
): HapticStrength | null {
  return hapticsSetting === 'ON' ? HAPTIC_EVENTS[event] : null;
}

import { isDisabledInLite } from './liteMode';
import type { Bezier, MotionGroup, MotionMode, MotionPreset, TimingConfig } from './types';

// Kelompok yang tetap jalan karena membawa informasi waktu, bukan hiasan
export const REDUCED_MOTION_EXEMPT: readonly MotionGroup[] = ['timer'];

// Easing cadangan bila preset tidak punya kurva
const FALLBACK_EASING: Bezier = [0, 0, 1, 1];

// Apakah kelompok harus dimatikan pada mode tertentu
export function isGroupDisabled(group: MotionGroup, mode: MotionMode): boolean {
  if (mode === 'full' || REDUCED_MOTION_EXEMPT.includes(group)) return false;
  if (mode === 'reduced') return true;
  return isDisabledInLite(group);
}

// Preset tanpa gerak: langsung ke keadaan akhir, hanya opacity dipertahankan
export function toStaticPreset(preset: MotionPreset): MotionPreset {
  const fromOpacity = preset.from?.opacity;
  const toOpacity = preset.to?.opacity;
  return {
    group: preset.group,
    ...(fromOpacity === undefined ? {} : { from: { opacity: fromOpacity } }),
    ...(toOpacity === undefined ? {} : { to: { opacity: toOpacity } }),
    duration: 0,
  };
}

// Pilih preset sesuai mode, kembalikan preset diam bila kelompoknya mati
export function resolveMotion(preset: MotionPreset, mode: MotionMode): MotionPreset {
  return isGroupDisabled(preset.group, mode) ? toStaticPreset(preset) : preset;
}

// Konfigurasi withTiming dari preset, linear bila easing kosong
export function toTimingConfig(preset: MotionPreset): TimingConfig {
  return {
    duration: preset.duration,
    easingBezier: preset.easing ?? FALLBACK_EASING,
  };
}

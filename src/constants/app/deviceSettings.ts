import { ASYNC_STORAGE_KEYS } from './storageKeys.ts';

// Pilihan Lite Mode: Auto mengikuti deteksi perangkat.
export const LITE_MODE_OPTIONS = ['AUTO', 'ON', 'OFF'] as const;

// Pilihan sakelar On atau Off.
export const SWITCH_OPTIONS = ['ON', 'OFF'] as const;

// Tipe pilihan Lite Mode.
export type LiteModeOption = (typeof LITE_MODE_OPTIONS)[number];

// Tipe pilihan sakelar.
export type SwitchOption = (typeof SWITCH_OPTIONS)[number];

// Tabel pengaturan perangkat: pilihan, bawaan, dan kunci penyimpanan.
export const DEVICE_SETTINGS = {
  liteMode: {
    options: LITE_MODE_OPTIONS,
    defaultValue: 'AUTO',
    storageKey: ASYNC_STORAGE_KEYS.liteMode,
  },
  mascotMotion: {
    options: SWITCH_OPTIONS,
    defaultValue: 'ON',
    storageKey: ASYNC_STORAGE_KEYS.mascotMotion,
  },
  haptics: {
    options: SWITCH_OPTIONS,
    defaultValue: 'OFF',
    storageKey: ASYNC_STORAGE_KEYS.haptics,
  },
  confirmClear: {
    options: SWITCH_OPTIONS,
    defaultValue: 'ON',
    storageKey: ASYNC_STORAGE_KEYS.confirmClear,
  },
} as const;

// Nama pengaturan perangkat.
export type DeviceSettingName = keyof typeof DEVICE_SETTINGS;

// Bentuk nilai semua pengaturan perangkat.
export interface DeviceSettingsValues {
  liteMode: LiteModeOption;
  mascotMotion: SwitchOption;
  haptics: SwitchOption;
  confirmClear: SwitchOption;
}

// Nilai bawaan semua pengaturan perangkat.
export const DEFAULT_DEVICE_SETTINGS: DeviceSettingsValues = {
  liteMode: DEVICE_SETTINGS.liteMode.defaultValue,
  mascotMotion: DEVICE_SETTINGS.mascotMotion.defaultValue,
  haptics: DEVICE_SETTINGS.haptics.defaultValue,
  confirmClear: DEVICE_SETTINGS.confirmClear.defaultValue,
};

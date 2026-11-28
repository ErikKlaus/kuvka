import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import {
  DEFAULT_DEVICE_SETTINGS,
  DEVICE_SETTINGS,
  LITE_MODE_OPTIONS,
  SWITCH_OPTIONS,
} from '@constants/app/deviceSettings';
import type {
  DeviceSettingName,
  DeviceSettingsValues,
  LiteModeOption,
  SwitchOption,
} from '@constants/app/deviceSettings';

export interface DeviceSettingsContextValue {
  readonly settings: DeviceSettingsValues;
  readonly isLoaded: boolean;
  readonly setSetting: <K extends DeviceSettingName>(
    key: K,
    value: DeviceSettingsValues[K],
  ) => Promise<void>;
}

const DeviceSettingsContext = createContext<DeviceSettingsContextValue>({
  settings: DEFAULT_DEVICE_SETTINGS,
  isLoaded: false,
  setSetting: async () => {},
});

// Validasi nilai Lite Mode dari penyimpanan lokal. O(1)
function parseLiteMode(raw: string | null): LiteModeOption {
  return (LITE_MODE_OPTIONS as readonly string[]).includes(raw ?? '')
    ? (raw as LiteModeOption)
    : DEFAULT_DEVICE_SETTINGS.liteMode;
}

// Validasi nilai sakelar dari penyimpanan lokal. O(1)
function parseSwitch(raw: string | null, fallback: SwitchOption): SwitchOption {
  return (SWITCH_OPTIONS as readonly string[]).includes(raw ?? '')
    ? (raw as SwitchOption)
    : fallback;
}

export interface DeviceSettingsProviderProps {
  readonly children?: ReactNode;
  readonly initialSettings?: Partial<DeviceSettingsValues>;
}

// Penyedia pengaturan perangkat berbasis AsyncStorage, dimuat sekali saat aplikasi dibuka.
export function DeviceSettingsProvider({ children, initialSettings }: DeviceSettingsProviderProps) {
  const [settings, setSettings] = useState<DeviceSettingsValues>({
    ...DEFAULT_DEVICE_SETTINGS,
    ...initialSettings,
  });
  const [isLoaded, setIsLoaded] = useState(Boolean(initialSettings));

  useEffect(() => {
    if (initialSettings) return;
    let active = true;

    async function loadSettings(): Promise<void> {
      try {
        const entries = await AsyncStorage.multiGet([
          DEVICE_SETTINGS.liteMode.storageKey,
          DEVICE_SETTINGS.mascotMotion.storageKey,
          DEVICE_SETTINGS.haptics.storageKey,
          DEVICE_SETTINGS.confirmClear.storageKey,
        ]);
        if (!active) return;

        const map = new Map(entries);
        setSettings({
          liteMode: parseLiteMode(map.get(DEVICE_SETTINGS.liteMode.storageKey) ?? null),
          mascotMotion: parseSwitch(
            map.get(DEVICE_SETTINGS.mascotMotion.storageKey) ?? null,
            DEFAULT_DEVICE_SETTINGS.mascotMotion,
          ),
          haptics: parseSwitch(
            map.get(DEVICE_SETTINGS.haptics.storageKey) ?? null,
            DEFAULT_DEVICE_SETTINGS.haptics,
          ),
          confirmClear: parseSwitch(
            map.get(DEVICE_SETTINGS.confirmClear.storageKey) ?? null,
            DEFAULT_DEVICE_SETTINGS.confirmClear,
          ),
        });
      } catch {
        if (!active) return;
        setSettings(DEFAULT_DEVICE_SETTINGS);
      } finally {
        if (active) setIsLoaded(true);
      }
    }

    void loadSettings();
    return () => {
      active = false;
    };
  }, [initialSettings]);

  const setSetting = useCallback(
    async <K extends DeviceSettingName>(key: K, value: DeviceSettingsValues[K]): Promise<void> => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      try {
        await AsyncStorage.setItem(DEVICE_SETTINGS[key].storageKey, value);
      } catch {
        // Penyimpanan gagal; nilai di memori tetap terpakai untuk sesi ini.
      }
    },
    [],
  );

  const value = useMemo<DeviceSettingsContextValue>(
    () => ({ settings, isLoaded, setSetting }),
    [settings, isLoaded, setSetting],
  );

  return <DeviceSettingsContext.Provider value={value}>{children}</DeviceSettingsContext.Provider>;
}

// Akses pengaturan perangkat dari konteks.
export function useDeviceSettings(): DeviceSettingsContextValue {
  return useContext(DeviceSettingsContext);
}

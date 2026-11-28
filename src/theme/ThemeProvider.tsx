import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { useDeviceSettings } from './DeviceSettingsProvider';
import { detectLiteMode } from './liteModeDetector';
import { TOKENS } from './tokens';
import type { Tokens } from './tokens';

export interface ThemeContextValue {
  readonly tokens: Tokens;
  readonly isLiteMode: boolean;
  readonly autoDetectedLiteMode: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  tokens: TOKENS,
  isLiteMode: false,
  autoDetectedLiteMode: false,
});

export interface ThemeProviderProps {
  readonly children?: ReactNode;
  readonly detector?: () => Promise<boolean>;
}

// Penyedia token desain dan status Lite Mode (otomatis atau timpaan pengguna).
export function ThemeProvider({ children, detector = detectLiteMode }: ThemeProviderProps) {
  const { settings } = useDeviceSettings();
  const [autoDetectedLiteMode, setAutoDetectedLiteMode] = useState(false);

  useEffect(() => {
    let active = true;
    void detector()
      .then((detected) => {
        if (active) setAutoDetectedLiteMode(detected);
      })
      .catch(() => {
        if (active) setAutoDetectedLiteMode(false);
      });
    return () => {
      active = false;
    };
  }, [detector]);

  const isLiteMode =
    settings.liteMode === 'ON' ? true : settings.liteMode === 'OFF' ? false : autoDetectedLiteMode;

  const value = useMemo<ThemeContextValue>(
    () => ({ tokens: TOKENS, isLiteMode, autoDetectedLiteMode }),
    [isLiteMode, autoDetectedLiteMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Akses token desain dan status Lite Mode dari konteks tema.
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

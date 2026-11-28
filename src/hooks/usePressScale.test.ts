import { act, renderHook } from '@testing-library/react-native';
import { createElement } from 'react';
import type { ReactNode } from 'react';

import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';
import { usePressScale } from './usePressScale';

// Pembungkus penyedia tema untuk pengujian hook usePressScale.
function makeWrapper(liteMode: 'ON' | 'OFF') {
  return function Wrapper({ children }: { children: ReactNode }) {
    const themeEl = createElement(
      ThemeProvider,
      { detector: async () => liteMode === 'ON' },
      children,
    );
    return createElement(DeviceSettingsProvider, { initialSettings: { liteMode } }, themeEl);
  };
}

describe('usePressScale', () => {
  it('returns no animation in lite mode', async () => {
    const { result } = await renderHook(() => usePressScale(), { wrapper: makeWrapper('ON') });

    await act(async () => {
      result.current.onPressIn();
    });
    expect(result.current.scale).toBe(1);
    expect(result.current.durationMs).toBe(0);
  });

  it('scales down when pressed in full motion mode', async () => {
    const { result } = await renderHook(() => usePressScale(), { wrapper: makeWrapper('OFF') });

    await act(async () => {
      result.current.onPressIn();
    });
    expect(result.current.scale).toBe(0.97);
    expect(result.current.durationMs).toBe(150);

    await act(async () => {
      result.current.onPressOut();
    });
    expect(result.current.scale).toBe(1);
  });
});

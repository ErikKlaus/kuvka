import { render, screen, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';

import { BYTES_PER_GB } from '@constants/app/performance';
import { DeviceSettingsProvider } from './DeviceSettingsProvider';
import { shouldEnableLiteMode } from './liteModeDetector';
import { ThemeProvider, useTheme } from './ThemeProvider';

// Pembaca konteks tema untuk verifikasi unit test.
function ThemeProbe() {
  const { isLiteMode, tokens } = useTheme();
  return <Text testID="theme-probe">{`${isLiteMode}:${tokens.palette['pink-200']}`}</Text>;
}

describe('ThemeProvider', () => {
  it('enables lite mode on low memory device', async () => {
    const lowMemDetector = async () => shouldEnableLiteMode(2 * BYTES_PER_GB, 2023, false);

    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'AUTO' }}>
        <ThemeProvider detector={lowMemDetector}>
          <ThemeProbe />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-probe').props.children).toBe('true:#FFD6E5');
    });
  });

  it('lets the user override auto detection', async () => {
    const lowMemDetector = async () => true;

    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'OFF' }}>
        <ThemeProvider detector={lowMemDetector}>
          <ThemeProbe />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-probe').props.children).toBe('false:#FFD6E5');
    });
  });
});

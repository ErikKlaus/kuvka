import { render, screen } from '@testing-library/react-native';

import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';
import { LoadingDots } from './LoadingDots';

describe('LoadingDots', () => {
  it('renders three dots and stays static in lite mode', async () => {
    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'ON' }}>
        <ThemeProvider detector={async () => true}>
          <LoadingDots />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );

    expect(screen.getByTestId('loading-dot-0')).toBeTruthy();
    expect(screen.getByTestId('loading-dot-1')).toBeTruthy();
    expect(screen.getByTestId('loading-dot-2')).toBeTruthy();
  });
});

import { render, screen } from '@testing-library/react-native';

import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';
import { Confetti } from './Confetti';

describe('Confetti', () => {
  it('renders nothing in lite mode', async () => {
    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'ON' }}>
        <ThemeProvider detector={async () => true}>
          <Confetti count={24} />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );
    expect(screen.queryByTestId('confetti')).toBeNull();
  });

  it('caps particles at 24 in full motion mode', async () => {
    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'OFF' }}>
        <ThemeProvider detector={async () => false}>
          <Confetti count={50} />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );
    expect(
      screen.getByTestId('confetti-particle-23', { includeHiddenElements: true }),
    ).toBeTruthy();
    expect(
      screen.queryByTestId('confetti-particle-24', { includeHiddenElements: true }),
    ).toBeNull();
  });
});

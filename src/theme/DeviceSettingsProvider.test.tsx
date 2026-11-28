import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';

import { DEFAULT_DEVICE_SETTINGS } from '@constants/app/deviceSettings';
import { DeviceSettingsProvider, useDeviceSettings } from './DeviceSettingsProvider';

jest.mock('@react-native-async-storage/async-storage', () => ({
  multiGet: jest.fn(),
  setItem: jest.fn(),
}));

// Pembaca nilai pengaturan perangkat untuk verifikasi unit test.
function SettingsProbe() {
  const { settings, isLoaded } = useDeviceSettings();
  return (
    <Text testID="probe">
      {`${isLoaded}:${settings.liteMode}:${settings.mascotMotion}:${settings.haptics}:${settings.confirmClear}`}
    </Text>
  );
}

describe('DeviceSettingsProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('falls back to defaults when storage throws', async () => {
    (AsyncStorage.multiGet as jest.Mock).mockRejectedValueOnce(new Error('storage error'));

    await render(
      <DeviceSettingsProvider>
        <SettingsProbe />
      </DeviceSettingsProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('probe').props.children).toBe(
        `true:${DEFAULT_DEVICE_SETTINGS.liteMode}:${DEFAULT_DEVICE_SETTINGS.mascotMotion}:${DEFAULT_DEVICE_SETTINGS.haptics}:${DEFAULT_DEVICE_SETTINGS.confirmClear}`,
      );
    });
  });

  it('loads stored settings once on mount', async () => {
    (AsyncStorage.multiGet as jest.Mock).mockResolvedValueOnce([
      ['kuvka.liteMode', 'ON'],
      ['kuvka.mascotMotion', 'OFF'],
      ['kuvka.haptics', 'ON'],
      ['kuvka.confirmClear', 'OFF'],
    ]);

    await render(
      <DeviceSettingsProvider>
        <SettingsProbe />
      </DeviceSettingsProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('probe').props.children).toBe('true:ON:OFF:ON:OFF');
    });
    expect(AsyncStorage.multiGet).toHaveBeenCalledTimes(1);
  });
});

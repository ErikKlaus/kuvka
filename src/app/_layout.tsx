import '../../global.css';

import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from '@components/ErrorBoundary/ErrorBoundary';
import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';

// Akar aplikasi Kuvka: membungkus SafeArea, pengaturan perangkat, tema, dan penangkap galat.
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <DeviceSettingsProvider>
        <ThemeProvider>
          <ErrorBoundary>
            <Stack screenOptions={{ headerShown: false }} />
          </ErrorBoundary>
        </ThemeProvider>
      </DeviceSettingsProvider>
    </SafeAreaProvider>
  );
}

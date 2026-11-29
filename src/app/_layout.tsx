import '../../global.css';

import { LilitaOne_400Regular } from '@expo-google-fonts/lilita-one';
import {
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { inject } from '@vercel/analytics';
import { useFonts } from 'expo-font';
import * as Linking from 'expo-linking';
import { Stack, usePathname, useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from '@components/ErrorBoundary/ErrorBoundary';
import { PUBLIC_ROUTES, ROUTE_PATHS, parseInviteLink } from '@constants/app/routes';
import { restoreAuthSession } from '@services/authService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useSessionStore } from '@stores/useSessionStore';
import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider, useTheme } from '@theme/ThemeProvider';
import { registerServiceWorker } from '@utils/registerServiceWorker';
import { resolveEntryRoute } from '@utils/resolveEntryRoute';
import { getScreenAnimation } from '@utils/screenTransition';

const PUBLIC_PATHS: readonly string[] = [
  ...PUBLIC_ROUTES.map((name) => ROUTE_PATHS[name]),
  '/auth/callback',
];

// Menutup jendela popup OAuth web begitu halaman callback dimuat.
WebBrowser.maybeCompleteAuthSession();

// Mengaktifkan Vercel Web Analytics dan service worker PWA khusus pada web.
if (Platform.OS === 'web') {
  inject();
  registerServiceWorker();
}

// Penjaga rute dan penangkap tautan undangan kuvka://r/{code}.
function SessionGate() {
  const router = useRouter();
  const pathname = usePathname();
  const status = useSessionStore((s) => s.status);
  const onboardingSeen = useSessionStore((s) => s.onboardingSeen);
  const privacyConsented = useSessionStore((s) => s.privacyConsented);
  const pendingInviteCode = useSessionStore((s) => s.pendingInviteCode);
  const restore = useSessionStore((s) => s.restore);
  const setPendingInviteCode = useSessionStore((s) => s.setPendingInviteCode);

  useEffect(() => {
    void restore(() => restoreAuthSession(getSupabaseClient()));
  }, [restore]);

  useEffect(() => {
    const captureUrl = (url: string | null) => {
      if (!url) return;
      const code = parseInviteLink(url);
      if (code) {
        setPendingInviteCode(code);
      }
    };
    void Linking.getInitialURL().then(captureUrl);
    const sub = Linking.addEventListener('url', ({ url }) => captureUrl(url));
    return () => sub.remove();
  }, [setPendingInviteCode]);

  useEffect(() => {
    if (status === 'restoring') return;
    if (status === 'signedOut' && !PUBLIC_PATHS.includes(pathname)) {
      router.replace(ROUTE_PATHS.Login as never);
      return;
    }
    if (status === 'signedIn' && pathname === ROUTE_PATHS.Login) {
      const next = resolveEntryRoute({
        status,
        onboardingSeen,
        privacyConsented,
        pendingInviteCode,
      });
      router.replace(next as never);
    }
  }, [status, onboardingSeen, privacyConsented, pendingInviteCode, pathname, router]);

  return null;
}

// Stack navigasi yang menonaktifkan animasi transisi saat Lite Mode aktif.
function RootNavigator() {
  const { isLiteMode } = useTheme();
  return (
    <Stack screenOptions={{ headerShown: false, animation: getScreenAnimation(isLiteMode) }} />
  );
}

// Akar aplikasi Kuvka: membungkus SafeArea, pengaturan perangkat, tema, penjaga sesi, dan penangkap galat.
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    LilitaOne: LilitaOne_400Regular,
    'PlusJakartaSans-Medium': PlusJakartaSans_500Medium,
    'PlusJakartaSans-Bold': PlusJakartaSans_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <DeviceSettingsProvider>
        <ThemeProvider>
          <ErrorBoundary>
            <SessionGate />
            <RootNavigator />
          </ErrorBoundary>
        </ThemeProvider>
      </DeviceSettingsProvider>
    </SafeAreaProvider>
  );
}

import type { ExpoConfig } from 'expo/config';

import {
  APP_NAME,
  APP_ORIENTATION,
  APP_SCHEME,
  APP_VERSION,
  PROPOSED_PACKAGE_ID,
} from './src/constants/app/appMeta.ts';

const SPLASH_BACKGROUND = '#FFD6E5';
const INVITE_PATH_PREFIX = '/';

// Konfigurasi Expo: orientasi tegak, tema terang, skema kuvka, dan tautan undangan Android.
const config: ExpoConfig = {
  name: APP_NAME,
  slug: 'kuvka',
  version: APP_VERSION,
  orientation: APP_ORIENTATION,
  icon: './assets/images/icon.png',
  scheme: APP_SCHEME,
  userInterfaceStyle: 'light',
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './public/icons/icon-192.png',
    name: 'Kuvka — Kuis Pasangan & Teman',
    shortName: APP_NAME,
    themeColor: '#FF7FAE',
    backgroundColor: '#FFF7FA',
    display: 'standalone',
  },
  android: {
    package: PROPOSED_PACKAGE_ID,
    adaptiveIcon: {
      backgroundColor: SPLASH_BACKGROUND,
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    intentFilters: [
      {
        action: 'VIEW',
        category: ['BROWSABLE', 'DEFAULT'],
        data: [{ scheme: APP_SCHEME, host: 'r', pathPrefix: INVITE_PATH_PREFIX }],
      },
    ],
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    'expo-dev-client',
    'expo-web-browser',
    [
      'expo-splash-screen',
      {
        backgroundColor: SPLASH_BACKGROUND,
        image: './assets/images/splash-icon.png',
        imageWidth: 200,
      },
    ],
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
};

export default config;

// Awalan semua kunci penyimpanan lokal.
export const STORAGE_KEY_PREFIX = 'kuvka.';

// Versi skema penyimpanan lokal, naikkan bila bentuk nilai berubah.
export const STORAGE_SCHEMA_VERSION = 1;

// Kunci AsyncStorage untuk pengaturan perangkat dan penanda sekali tampil.
export const ASYNC_STORAGE_KEYS = {
  schemaVersion: 'kuvka.schemaVersion',
  liteMode: 'kuvka.liteMode',
  mascotMotion: 'kuvka.mascotMotion',
  haptics: 'kuvka.haptics',
  confirmClear: 'kuvka.confirmClear',
  onboardingSeen: 'kuvka.onboardingSeen',
  privacyConsent: 'kuvka.privacyConsent',
} as const;

// Kunci SecureStore untuk sesi login dan kunci enkripsinya.
export const SECURE_STORE_KEYS = {
  session: 'kuvka.session',
  sessionEncryptionKey: 'kuvka.sessionKey',
} as const;

// Tipe kunci AsyncStorage.
export type AsyncStorageKey = (typeof ASYNC_STORAGE_KEYS)[keyof typeof ASYNC_STORAGE_KEYS];

// Tipe kunci SecureStore.
export type SecureStoreKey = (typeof SECURE_STORE_KEYS)[keyof typeof SECURE_STORE_KEYS];

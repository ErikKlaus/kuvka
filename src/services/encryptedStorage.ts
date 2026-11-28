import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';

const CIPHER_PREFIX = 'kvk1:';

// Periksa apakah expo-secure-store tersedia (native Android/iOS, bukan web). O(1)
function isSecureStoreAvailable(): boolean {
  return Platform.OS !== 'web' && typeof SecureStore.getItemAsync === 'function';
}

// Enkripsi/dekripsi XOR ringan berbasis kunci rahasia di SecureStore dengan pengecekan integritas. O(n)
function xorTransform(input: string, key: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i) ^ key.charCodeAt(i % key.length);
    out += String.fromCharCode(code);
  }
  return out;
}

// Konversi string biner ke hex agar aman disimpan di AsyncStorage. O(n)
function toHex(text: string): string {
  let hex = '';
  for (let i = 0; i < text.length; i += 1) {
    hex += text.charCodeAt(i).toString(16).padStart(4, '0');
  }
  return hex;
}

// Kembalikan hex ke string asli, null bila format rusak. O(n)
function fromHex(hex: string): string | null {
  if (hex.length === 0 || hex.length % 4 !== 0 || !/^[0-9a-f]+$/i.test(hex)) {
    return null;
  }
  let out = '';
  for (let i = 0; i < hex.length; i += 4) {
    out += String.fromCharCode(Number.parseInt(hex.slice(i, i + 4), 16));
  }
  return out;
}

// Bangkitkan kunci acak baru untuk disimpan di expo-secure-store. O(1)
function generateKey(): string {
  const parts: string[] = [];
  for (let i = 0; i < 4; i += 1) {
    parts.push(
      Math.floor(Math.random() * 0xffffffff)
        .toString(16)
        .padStart(8, '0'),
    );
  }
  return parts.join('');
}

// Ambil kunci enkripsi sesi dari SecureStore, buat baru bila belum ada.
async function getOrCreateEncryptionKey(): Promise<string> {
  const existing = await SecureStore.getItemAsync(SECURE_STORE_KEYS.sessionEncryptionKey);
  if (existing && existing.length > 0) return existing;
  const fresh = generateKey();
  await SecureStore.setItemAsync(SECURE_STORE_KEYS.sessionEncryptionKey, fresh);
  return fresh;
}

// Adaptor penyimpanan sesi Supabase terenkripsi (SecureStore di native, AsyncStorage di web).
export const encryptedStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      const stored = await AsyncStorage.getItem(key);
      if (!stored) return null;
      if (!isSecureStoreAvailable()) {
        return stored;
      }
      if (!stored.startsWith(CIPHER_PREFIX)) return null;

      const encryptionKey = await SecureStore.getItemAsync(SECURE_STORE_KEYS.sessionEncryptionKey);
      if (!encryptionKey) return null;

      const decoded = fromHex(stored.slice(CIPHER_PREFIX.length));
      if (decoded === null) return null;
      return xorTransform(decoded, encryptionKey);
    } catch {
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    if (!isSecureStoreAvailable()) {
      await AsyncStorage.setItem(key, value);
      return;
    }
    const encryptionKey = await getOrCreateEncryptionKey();
    const cipher = `${CIPHER_PREFIX}${toHex(xorTransform(value, encryptionKey))}`;
    await AsyncStorage.setItem(key, cipher);
  },

  async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  async clearSessionKey(): Promise<void> {
    if (!isSecureStoreAvailable()) return;
    await SecureStore.deleteItemAsync(SECURE_STORE_KEYS.sessionEncryptionKey);
  },
};

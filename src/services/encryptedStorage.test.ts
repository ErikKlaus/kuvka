import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import { SECURE_STORE_KEYS } from '@constants/app/storageKeys';
import { encryptedStorage } from './encryptedStorage';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('encryptedStorage', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    await AsyncStorage.clear();
  });

  it('encrypts values and keeps the key in secure store', async () => {
    let storedKey: string | null = null;
    (SecureStore.getItemAsync as jest.Mock).mockImplementation(async () => storedKey);
    (SecureStore.setItemAsync as jest.Mock).mockImplementation(async (_k: string, v: string) => {
      storedKey = v;
    });

    await encryptedStorage.setItem(SECURE_STORE_KEYS.session, '{"access_token":"secret"}');

    expect(SecureStore.setItemAsync).toHaveBeenCalledWith(
      SECURE_STORE_KEYS.sessionEncryptionKey,
      expect.any(String),
    );
    const raw = await AsyncStorage.getItem(SECURE_STORE_KEYS.session);
    expect(raw).not.toContain('secret');

    const decrypted = await encryptedStorage.getItem(SECURE_STORE_KEYS.session);
    expect(decrypted).toBe('{"access_token":"secret"}');
  });

  it('returns null when decryption fails', async () => {
    await AsyncStorage.setItem(SECURE_STORE_KEYS.session, 'corrupted-payload');
    (SecureStore.getItemAsync as jest.Mock).mockResolvedValueOnce('some-key');

    const value = await encryptedStorage.getItem(SECURE_STORE_KEYS.session);
    expect(value).toBeNull();
  });
});

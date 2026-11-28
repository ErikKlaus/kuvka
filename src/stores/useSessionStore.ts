import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

import { ASYNC_STORAGE_KEYS } from '@constants/app/storageKeys';
import type { AuthSession } from '@services/authService';

export type SessionStatus = 'restoring' | 'signedOut' | 'signedIn';

export interface SessionStoreState {
  readonly status: SessionStatus;
  readonly session: AuthSession | null;
  readonly onboardingSeen: boolean;
  readonly privacyConsented: boolean;
  readonly pendingInviteCode: string | null;
  readonly restore: (loader: () => Promise<AuthSession | null>) => Promise<void>;
  readonly signIn: (session: AuthSession) => void;
  readonly signOut: (runner?: () => Promise<void>) => Promise<void>;
  readonly markOnboardingSeen: () => Promise<void>;
  readonly acceptPrivacyConsent: () => Promise<void>;
  readonly setPendingInviteCode: (code: string | null) => void;
  readonly consumePendingInviteCode: () => string | null;
}

// Store Zustand sesi login, status onboarding/privasi, dan kode undangan tertunda.
export const useSessionStore = create<SessionStoreState>((set, get) => ({
  status: 'restoring',
  session: null,
  onboardingSeen: false,
  privacyConsented: false,
  pendingInviteCode: null,

  restore: async (loader) => {
    set({ status: 'restoring' });
    const [session, onboardingFlag, consentFlag] = await Promise.all([
      loader().catch(() => null),
      AsyncStorage.getItem(ASYNC_STORAGE_KEYS.onboardingSeen).catch(() => null),
      AsyncStorage.getItem(ASYNC_STORAGE_KEYS.privacyConsent).catch(() => null),
    ]);
    set({
      session,
      status: session ? 'signedIn' : 'signedOut',
      onboardingSeen: onboardingFlag === '1',
      privacyConsented: consentFlag === '1',
    });
  },

  signIn: (session) => {
    set({ session, status: 'signedIn' });
  },

  signOut: async (runner) => {
    if (runner) await runner();
    set({ session: null, status: 'signedOut' });
  },

  markOnboardingSeen: async () => {
    set({ onboardingSeen: true });
    await AsyncStorage.setItem(ASYNC_STORAGE_KEYS.onboardingSeen, '1').catch(() => {});
  },

  acceptPrivacyConsent: async () => {
    set({ privacyConsented: true });
    await AsyncStorage.setItem(ASYNC_STORAGE_KEYS.privacyConsent, '1').catch(() => {});
  },

  setPendingInviteCode: (code) => {
    set({ pendingInviteCode: code });
  },

  consumePendingInviteCode: () => {
    const code = get().pendingInviteCode;
    if (code !== null) set({ pendingInviteCode: null });
    return code;
  },
}));

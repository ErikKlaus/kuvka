import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';

import { LoginScreen } from '@screens/Login/LoginScreen';
import { toAppError } from '@services/appError';
import { signInWithGoogleOAuth } from '@services/authService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useSessionStore } from '@stores/useSessionStore';
import { resolveEntryRoute } from '@utils/resolveEntryRoute';

// Rute tipis Login: menjalankan Google OAuth PKCE Supabase, menyimpan sesi, dan mengarahkan pengguna.
export default function LoginRoute() {
  const router = useRouter();
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const signIn = useSessionStore((s) => s.signIn);
  const onboardingSeen = useSessionStore((s) => s.onboardingSeen);
  const privacyConsented = useSessionStore((s) => s.privacyConsented);
  const pendingInviteCode = useSessionStore((s) => s.pendingInviteCode);

  const handleSignInWithGoogle = async () => {
    setErrorCode(null);
    try {
      const session = await signInWithGoogleOAuth(
        getSupabaseClient(),
        (url, redirectUrl) => WebBrowser.openAuthSessionAsync(url, redirectUrl),
        Linking.createURL('auth/callback'),
      );
      signIn(session);
      const next = resolveEntryRoute({
        status: 'signedIn',
        onboardingSeen,
        privacyConsented,
        pendingInviteCode,
      });
      router.replace(next as never);
    } catch (err) {
      setErrorCode(toAppError(err).code);
    }
  };

  return <LoginScreen onSignInWithGoogle={handleSignInWithGoogle} errorCode={errorCode} />;
}

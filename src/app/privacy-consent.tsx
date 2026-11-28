import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { PrivacyConsentScreen } from '@screens/PrivacyConsent/PrivacyConsentScreen';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis PrivacyConsent: menyimpan persetujuan privasi atau kembali ke Login.
export default function PrivacyConsentRoute() {
  const router = useRouter();
  const acceptPrivacyConsent = useSessionStore((s) => s.acceptPrivacyConsent);
  return (
    <PrivacyConsentScreen
      onAccept={() => {
        void acceptPrivacyConsent();
        router.replace(ROUTE_PATHS.Home as never);
      }}
      onDecline={() => router.replace(ROUTE_PATHS.Login as never)}
    />
  );
}

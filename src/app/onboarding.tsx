import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { OnboardingScreen } from '@screens/Onboarding/OnboardingScreen';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis Onboarding: menandai onboarding selesai lalu lanjut ke PrivacyConsent.
export default function OnboardingRoute() {
  const router = useRouter();
  const markOnboardingSeen = useSessionStore((s) => s.markOnboardingSeen);
  return (
    <OnboardingScreen
      onFinish={() => {
        void markOnboardingSeen();
        router.replace(ROUTE_PATHS.PrivacyConsent as never);
      }}
    />
  );
}

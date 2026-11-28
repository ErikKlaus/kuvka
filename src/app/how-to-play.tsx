import { useLocalSearchParams, useRouter } from 'expo-router';

import { isGameMode } from '@game/gameMode';
import { HowToPlayScreen } from '@screens/HowToPlay/HowToPlayScreen';

// Rute tipis HowToPlay: menampilkan panduan mode dari MODE_RULES.
export default function HowToPlayRoute() {
  const router = useRouter();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const initialMode = mode && isGameMode(mode) ? mode : undefined;
  return <HowToPlayScreen initialMode={initialMode} onBack={() => router.back()} />;
}

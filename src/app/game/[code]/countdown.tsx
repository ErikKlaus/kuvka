import { useLocalSearchParams, useRouter } from 'expo-router';

import { resolveRoutePath } from '@constants/app/routes';
import { CountdownScreen } from '@screens/Countdown/CountdownScreen';

// Rute tipis Countdown: hitung mundur lalu masuk otomatis ke layar Question.
export default function CountdownRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  return (
    <CountdownScreen
      onComplete={() => router.replace(resolveRoutePath('Question', { code: code ?? '' }) as never)}
    />
  );
}

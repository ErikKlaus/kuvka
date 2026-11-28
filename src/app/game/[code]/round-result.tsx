import { useLocalSearchParams, useRouter } from 'expo-router';

import { resolveRoutePath } from '@constants/app/routes';
import { RoundResultScreen } from '@screens/RoundResult/RoundResultScreen';
import { useRoomStore } from '@stores/useRoomStore';

// Rute tipis RoundResult: menampilkan hasil ronde dan klasemen sementara.
export default function RoundResultRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const lastResult = useRoomStore((s) => s.lastRoundResult);

  const standings = (room?.players ?? []).map((p) => ({
    id: p.id,
    name: p.displayName,
    delta: lastResult?.round_scores[p.id] ?? 0,
    total: p.score,
  }));

  return (
    <RoundResultScreen
      isCorrect={true}
      pointsGained={0}
      correctAnswerText=""
      standings={standings}
      onNext={() => router.replace(resolveRoutePath('FinalResult', { code: code ?? '' }) as never)}
    />
  );
}

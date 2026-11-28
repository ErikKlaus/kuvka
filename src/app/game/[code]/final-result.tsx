import { useLocalSearchParams, useRouter } from 'expo-router';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { FinalResultScreen } from '@screens/FinalResult/FinalResultScreen';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis FinalResult: menampilkan pemenang akhir dan tombol Main Lagi / Home.
export default function FinalResultRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  const standings = [...(room?.players ?? [])]
    .sort((a, b) => b.score - a.score)
    .map((p) => ({ id: p.id, name: p.displayName, score: p.score }));

  const isDraw = standings.length >= 2 && standings[0]?.score === standings[1]?.score;

  return (
    <FinalResultScreen
      standings={standings}
      isDraw={isDraw}
      winnerName={standings[0]?.name ?? ''}
      isHost={room ? room.hostId === userId : false}
      onPlayAgain={() => router.replace(resolveRoutePath('Lobby', { code: code ?? '' }) as never)}
      onBackHome={() => router.replace(ROUTE_PATHS.Home)}
    />
  );
}

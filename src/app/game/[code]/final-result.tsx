import { useLocalSearchParams, useRouter } from 'expo-router';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { FinalResultScreen } from '@screens/FinalResult/FinalResultScreen';
import { leaveRoom, resetRoom } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis FinalResult: menampilkan pemenang akhir, tombol Main Lagi (reset_room), dan kembali ke Home.
export default function FinalResultRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const applySnapshot = useRoomStore((s) => s.applySnapshot);
  const clearRoom = useRoomStore((s) => s.clearRoom);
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
      onPlayAgain={() => {
        if (!room) return;
        void resetRoom(getSupabaseClient(), room.roomId).then((snap) => {
          applySnapshot(snap);
          router.replace(resolveRoutePath('Lobby', { code: code ?? snap.code }) as never);
        });
      }}
      onBackHome={() => {
        if (room) {
          void leaveRoom(getSupabaseClient(), room.roomId);
        }
        clearRoom();
        router.replace(ROUTE_PATHS.Home as never);
      }}
    />
  );
}

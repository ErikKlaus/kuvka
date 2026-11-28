import { useRouter } from 'expo-router';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { LobbyScreen } from '@screens/Lobby/LobbyScreen';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis Lobby: menghubungkan LobbyScreen dengan store room aktif.
export default function LobbyRoute() {
  const router = useRouter();
  const room = useRoomStore((s) => s.room);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  if (!room) {
    return <LoadingScreen />;
  }

  return (
    <LobbyScreen
      room={room}
      currentUserId={userId}
      onOpenSettings={() =>
        router.push(resolveRoutePath('RoomSettings', { code: room.code }) as never)
      }
      onStartGame={() =>
        router.replace(resolveRoutePath('Countdown', { code: room.code }) as never)
      }
      onBack={() => router.replace(ROUTE_PATHS.Home)}
    />
  );
}

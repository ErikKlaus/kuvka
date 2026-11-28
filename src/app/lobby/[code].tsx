import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { useHeartbeat } from '@hooks/useHeartbeat';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { LobbyScreen } from '@screens/Lobby/LobbyScreen';
import { startGame } from '@services/gameEngineService';
import {
  addBot,
  getRoomState,
  joinRoom,
  leaveRoom,
  sendHeartbeat,
  setReady,
} from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';
import { wasKickedFromRoom } from '@utils/presenceHelpers';

// Rute tipis Lobby: menyambungkan LobbyScreen ke RPC room, Realtime channel, dan heartbeat.
export default function LobbyRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const applySnapshot = useRoomStore((s) => s.applySnapshot);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  useEffect(() => {
    if (room || !code) return;
    void joinRoom(getSupabaseClient(), code)
      .then((snap) => applySnapshot(snap))
      .catch(() => router.replace(ROUTE_PATHS.Home as never));
  }, [room, code, applySnapshot, router]);

  const fetchSnapshot = useCallback(
    (roomId: string) => getRoomState(getSupabaseClient(), roomId),
    [],
  );

  useRoomChannel({
    client: getSupabaseClient() as never,
    roomId: room?.roomId ?? null,
    fetchSnapshot,
  });

  const onBeat = useCallback((roomId: string) => sendHeartbeat(getSupabaseClient(), roomId), []);
  useHeartbeat({ roomId: room?.roomId ?? null, onBeat });

  useEffect(() => {
    if (!room) return;
    if (wasKickedFromRoom(room, userId)) {
      clearRoom();
      router.replace(ROUTE_PATHS.Home as never);
      return;
    }
    if (room.status === 'COUNTDOWN') {
      router.replace(resolveRoutePath('Countdown', { code: room.code }) as never);
    } else if (room.status === 'QUESTION') {
      router.replace(resolveRoutePath('Question', { code: room.code }) as never);
    }
  }, [room, userId, clearRoom, router]);

  if (!room) {
    return <LoadingScreen />;
  }

  const refresh = async () => {
    const snap = await getRoomState(getSupabaseClient(), room.roomId);
    applySnapshot(snap);
  };

  return (
    <LobbyScreen
      room={room}
      currentUserId={userId}
      onToggleReady={(nextReady) => {
        void setReady(getSupabaseClient(), room.roomId, nextReady).then(refresh);
      }}
      onAddBot={() => {
        void addBot(getSupabaseClient(), room.roomId).then(refresh);
      }}
      onOpenSettings={() =>
        router.push(resolveRoutePath('RoomSettings', { code: room.code }) as never)
      }
      onStartGame={() => {
        void startGame(getSupabaseClient(), room.roomId)
          .then((res) => {
            const payload = (res as { round?: unknown } | undefined)?.round;
            if (payload) {
              applyEvent('round.started', payload);
            }
            return refresh();
          })
          .catch(() => {});
      }}
      onBack={() => {
        void leaveRoom(getSupabaseClient(), room.roomId).finally(() => {
          clearRoom();
          router.replace(ROUTE_PATHS.Home as never);
        });
      }}
    />
  );
}

import { useRouter } from 'expo-router';

import { defaultSettingsFor } from '@game/roomSettings';
import { RoomSettingsSheet } from '@screens/RoomSettings/RoomSettingsSheet';
import { configureRoom } from '@services/gameEngineService';
import { getRoomState } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis RoomSettings: menyimpan pengaturan room melalui game-engine aksi configure.
export default function RoomSettingsRoute() {
  const router = useRouter();
  const room = useRoomStore((s) => s.room);
  const applySnapshot = useRoomStore((s) => s.applySnapshot);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  return (
    <RoomSettingsSheet
      visible
      initialSettings={room?.settings ?? defaultSettingsFor('SPEED_BATTLE')}
      playerCount={room?.players.length ?? 2}
      hasBots={room ? room.players.some((p) => p.isBot) : false}
      isHost={room ? room.hostId === userId : false}
      onSave={(nextSettings) => {
        if (!room) {
          router.back();
          return;
        }
        void configureRoom(getSupabaseClient(), room.roomId, nextSettings)
          .then(() => getRoomState(getSupabaseClient(), room.roomId))
          .then((snap) => applySnapshot(snap))
          .catch(() => {})
          .finally(() => router.back());
      }}
      onClose={() => router.back()}
    />
  );
}

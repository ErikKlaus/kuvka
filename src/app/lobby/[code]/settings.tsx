import { useRouter } from 'expo-router';

import { defaultSettingsFor } from '@game/roomSettings';
import { RoomSettingsSheet } from '@screens/RoomSettings/RoomSettingsSheet';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis RoomSettings: membuka lembar pengaturan room untuk Host.
export default function RoomSettingsRoute() {
  const router = useRouter();
  const room = useRoomStore((s) => s.room);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  return (
    <RoomSettingsSheet
      visible
      initialSettings={room?.settings ?? defaultSettingsFor('SPEED_BATTLE')}
      playerCount={room?.players.length ?? 2}
      isHost={room ? room.hostId === userId : false}
      onSave={() => router.back()}
      onClose={() => router.back()}
    />
  );
}

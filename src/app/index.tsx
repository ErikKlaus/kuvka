import { useRouter } from 'expo-router';
import { useState } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import type { GameMode } from '@game/gameMode';
import { HomeScreen } from '@screens/Home/HomeScreen';
import { toAppError } from '@services/appError';
import { createRoom, joinRoom } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis Home: membuat atau bergabung ke room live via Supabase RPC.
export default function Index() {
  const router = useRouter();
  const [joinError, setJoinError] = useState<string | null>(null);
  const displayName = useSessionStore((s) => s.session?.displayName ?? 'Kamu');
  const applySnapshot = useRoomStore((s) => s.applySnapshot);

  const handleCreateRoom = async (mode?: GameMode) => {
    setJoinError(null);
    try {
      const snapshot = await createRoom(getSupabaseClient(), mode);
      applySnapshot(snapshot);
      router.push(resolveRoutePath('Lobby', { code: snapshot.code }) as never);
    } catch (err) {
      setJoinError(toAppError(err).message);
    }
  };

  const handleJoinRoom = async (code: string) => {
    setJoinError(null);
    try {
      const snapshot = await joinRoom(getSupabaseClient(), code);
      applySnapshot(snapshot);
      router.push(resolveRoutePath('Lobby', { code: snapshot.code }) as never);
    } catch (err) {
      setJoinError(toAppError(err).message);
    }
  };

  return (
    <HomeScreen
      displayName={displayName}
      joinError={joinError}
      onCreateRoom={(mode) => void handleCreateRoom(mode)}
      onJoinRoom={(code) => void handleJoinRoom(code)}
      onOpenGallery={() => router.push(ROUTE_PATHS.Gallery as never)}
      onOpenProfile={() => router.push(ROUTE_PATHS.Profile as never)}
    />
  );
}

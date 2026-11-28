import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import type { GameMode } from '@game/gameMode';
import { canUseBots } from '@game/modeRules';
import { toggleModeInPlaylist } from '@game/roomSettings';
import { normalizeSettings } from '@game/settingsValidator';
import { useHeartbeat } from '@hooks/useHeartbeat';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { LobbyScreen } from '@screens/Lobby/LobbyScreen';
import { toAppError } from '@services/appError';
import { configureRoom, startGame } from '@services/gameEngineService';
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

// Salin kode room ke papan klip pada lingkungan web/perangkat bila tersedia.
async function copyTextToClipboard(text: string): Promise<void> {
  const nav = globalThis.navigator as { clipboard?: { writeText?: (v: string) => Promise<void> } };
  if (nav?.clipboard?.writeText) {
    await nav.clipboard.writeText(text);
  }
}

// Rute tipis Lobby: menyambungkan LobbyScreen ke RPC room, Realtime channel, heartbeat, dan snackbar salin.
export default function LobbyRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const applySnapshot = useRoomStore((s) => s.applySnapshot);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

  const [botRemovedNotice, setBotRemovedNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevBotCountRef = useRef(0);

  useEffect(() => {
    if (!room) return;
    const botCount = room.players.filter((p) => p.isBot).length;
    if (prevBotCountRef.current > 0 && botCount === 0 && !canUseBots(room.settings.mode)) {
      setBotRemovedNotice(true);
    }
    prevBotCountRef.current = botCount;
  }, [room]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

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
    if (room.status === 'COUNTDOWN' || room.status === 'QUESTION') {
      router.replace(resolveRoutePath('Countdown', { code: room.code }) as never);
    }
  }, [room, userId, clearRoom, router]);

  if (!room) {
    return <LoadingScreen />;
  }

  const refresh = async () => {
    const snap = await getRoomState(getSupabaseClient(), room.roomId);
    applySnapshot(snap);
  };

  const handleCopyCode = (roomCode: string) => {
    void copyTextToClipboard(roomCode).catch(() => {});
    setCopiedNotice(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setCopiedNotice(false), 2500);
  };

  const handleStartGame = async () => {
    if (isStarting) return;
    setIsStarting(true);
    setErrorMessage(null);
    try {
      const res = await startGame(getSupabaseClient(), room.roomId);
      if (res?.round) {
        applyEvent('round.started', res.round);
        router.replace(resolveRoutePath('Countdown', { code: room.code }) as never);
        return;
      }
      await refresh();
    } catch (err) {
      setErrorMessage(toAppError(err).message);
    } finally {
      setIsStarting(false);
    }
  };

  const handleToggleMode = async (mode: GameMode) => {
    setErrorMessage(null);
    const nextSettings = normalizeSettings(toggleModeInPlaylist(room.settings, mode));
    try {
      await configureRoom(getSupabaseClient(), room.roomId, nextSettings);
      await refresh();
    } catch (err) {
      setErrorMessage(toAppError(err).message);
    }
  };

  return (
    <LobbyScreen
      room={room}
      currentUserId={userId}
      botRemovedNotice={botRemovedNotice}
      copiedNotice={copiedNotice}
      errorMessage={errorMessage}
      isStarting={isStarting}
      onDismissBotNotice={() => setBotRemovedNotice(false)}
      onDismissError={() => setErrorMessage(null)}
      onCopyCode={handleCopyCode}
      onToggleMode={(mode) => {
        void handleToggleMode(mode);
      }}
      onToggleReady={(nextReady) => {
        void setReady(getSupabaseClient(), room.roomId, nextReady)
          .then(refresh)
          .catch((err) => setErrorMessage(toAppError(err).message));
      }}
      onAddBot={() => {
        void addBot(getSupabaseClient(), room.roomId)
          .then(refresh)
          .catch((err) => setErrorMessage(toAppError(err).message));
      }}
      onOpenSettings={() =>
        router.push(resolveRoutePath('RoomSettings', { code: room.code }) as never)
      }
      onStartGame={() => {
        void handleStartGame();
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

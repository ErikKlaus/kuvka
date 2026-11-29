import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import type { GameMode } from '@game/gameMode';
import { canUseBots } from '@game/modeRules';
import { toggleModeInPlaylist } from '@game/roomSettings';
import { normalizeSettings } from '@game/settingsValidator';
import { useHeartbeat } from '@hooks/useHeartbeat';
import { useLeaveGuard } from '@hooks/useLeaveGuard';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { LobbyScreen } from '@screens/Lobby/LobbyScreen';
import { toAppError } from '@services/appError';
import { configureRoom, startGame } from '@services/gameEngineService';
import {
  addBot,
  getRoomState,
  joinRoom,
  kickPlayer,
  leaveRoom,
  removeBot,
  sendHeartbeat,
  setReady,
} from '@services/roomService';
import type { RoomPlayerSnapshot } from '@services/roomService';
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
  const configTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const configSeqRef = useRef(0);
  const isSyncingConfigRef = useRef(false);
  const prevBotCountRef = useRef(0);

  const {
    isDialogOpen: isLeaveDialogOpen,
    openDialog: openLeaveDialog,
    closeDialog: closeLeaveDialog,
    confirmLeave,
  } = useLeaveGuard(Boolean(room));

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
      if (configTimerRef.current) clearTimeout(configTimerRef.current);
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

  const { notifyRoomRefresh } = useRoomChannel({
    client: getSupabaseClient() as never,
    roomId: room?.roomId ?? null,
    fetchSnapshot,
  });

  const roomId = room?.roomId ?? null;
  const roomStatus = room?.status ?? null;

  useEffect(() => {
    if (!roomId || roomStatus !== 'LOBBY') return;
    const interval = setInterval(() => {
      if (isSyncingConfigRef.current) return;
      void getRoomState(getSupabaseClient(), roomId)
        .then((snap) => {
          if (!isSyncingConfigRef.current) {
            applySnapshot(snap);
          }
        })
        .catch(() => {});
    }, 2500);
    return () => {
      clearInterval(interval);
    };
  }, [roomId, roomStatus, applySnapshot]);

  const onBeat = useCallback((id: string) => sendHeartbeat(getSupabaseClient(), id), []);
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

  const handleToggleMode = (mode: GameMode) => {
    const latestRoom = useRoomStore.getState().room;
    if (!latestRoom) return;
    setErrorMessage(null);
    const nextSettings = normalizeSettings(toggleModeInPlaylist(latestRoom.settings, mode));
    const nextPlayers = !canUseBots(nextSettings.mode)
      ? latestRoom.players.filter((p) => !p.isBot)
      : latestRoom.players;
    applySnapshot({ ...latestRoom, settings: nextSettings, players: nextPlayers });

    isSyncingConfigRef.current = true;
    const seq = ++configSeqRef.current;
    if (configTimerRef.current) clearTimeout(configTimerRef.current);
    configTimerRef.current = setTimeout(() => {
      void configureRoom(getSupabaseClient(), latestRoom.roomId, nextSettings)
        .then(() => {
          if (configSeqRef.current !== seq) return;
          isSyncingConfigRef.current = false;
          notifyRoomRefresh();
        })
        .catch((err) => {
          if (configSeqRef.current !== seq) return;
          isSyncingConfigRef.current = false;
          setErrorMessage(toAppError(err).message);
          void refresh().catch(() => {});
        });
    }, 220);
  };

  const handleRemovePlayer = async (player: RoomPlayerSnapshot) => {
    setErrorMessage(null);
    try {
      if (player.isBot) {
        await removeBot(getSupabaseClient(), room.roomId, player.id);
      } else {
        await kickPlayer(getSupabaseClient(), room.roomId, player.id);
      }
      await refresh();
      notifyRoomRefresh();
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
      isLeaveDialogOpen={isLeaveDialogOpen}
      onOpenLeaveDialog={openLeaveDialog}
      onCloseLeaveDialog={closeLeaveDialog}
      onDismissBotNotice={() => setBotRemovedNotice(false)}
      onDismissError={() => setErrorMessage(null)}
      onCopyCode={handleCopyCode}
      onToggleMode={handleToggleMode}
      onToggleReady={(nextReady) => {
        void setReady(getSupabaseClient(), room.roomId, nextReady)
          .then(async () => {
            await refresh();
            notifyRoomRefresh();
          })
          .catch((err) => setErrorMessage(toAppError(err).message));
      }}
      onAddBot={() => {
        void addBot(getSupabaseClient(), room.roomId)
          .then(async () => {
            await refresh();
            notifyRoomRefresh();
          })
          .catch((err) => setErrorMessage(toAppError(err).message));
      }}
      onRemovePlayer={(player) => {
        void handleRemovePlayer(player);
      }}
      onOpenSettings={() =>
        router.push(resolveRoutePath('RoomSettings', { code: room.code }) as never)
      }
      onStartGame={() => {
        void handleStartGame();
      }}
      onBack={() => {
        confirmLeave(() => {
          void leaveRoom(getSupabaseClient(), room.roomId).finally(() => {
            clearRoom();
            router.replace(ROUTE_PATHS.Home as never);
          });
        });
      }}
    />
  );
}

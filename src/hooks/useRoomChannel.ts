import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import { RECONNECT_BACKOFF_MS, SNAPSHOT_DEADLINE_MS } from '@game/limits';
import { subscribeRoomChannel } from '@services/realtimeService';
import type { RealtimeClientLike, RoomSubscription } from '@services/realtimeService';
import type { RoomSnapshot } from '@services/roomService';
import { useRoomStore } from '@stores/useRoomStore';

export interface UseRoomChannelOptions {
  readonly roomId: string | null;
  readonly client: RealtimeClientLike;
  readonly fetchSnapshot: (roomId: string) => Promise<RoomSnapshot>;
  readonly deadlineMs?: number | null;
}

export interface UseRoomChannelResult {
  readonly notifyRoomRefresh: () => void;
  readonly notifyPlayerLocked: (roundNo: number, playerId: string) => void;
}

// Berlangganan channel privat room sekali per roomId, dengan backoff 1/2/4/8 dtk dan snapshot pemulihan.
export function useRoomChannel({
  roomId,
  client,
  fetchSnapshot,
  deadlineMs = null,
}: UseRoomChannelOptions): UseRoomChannelResult {
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const applySnapshot = useRoomStore((s) => s.applySnapshot);
  const markPlayerLocked = useRoomStore((s) => s.markPlayerLocked);
  const setReconnecting = useRoomStore((s) => s.setReconnecting);
  const attemptRef = useRef(0);
  const subRef = useRef<RoomSubscription | null>(null);

  useEffect(() => {
    if (!roomId) return;
    let active = true;
    let sub: RoomSubscription | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const pullSnapshot = async () => {
      try {
        const snapshot = await fetchSnapshot(roomId);
        if (active) applySnapshot(snapshot);
      } catch {
        // Kegagalan snapshot akan dicoba ulang pada reconnect berikutnya.
      }
    };

    const connect = () => {
      if (!active) return;
      sub = subscribeRoomChannel(client, roomId, {
        onEvent: (event, payload) => {
          if (!active) return;
          if (event === 'room.state' && payload && typeof payload === 'object') {
            const msg = payload as {
              refresh?: boolean;
              locked?: { round_no?: number; player_id?: string };
            };
            if (msg.refresh) {
              void pullSnapshot();
              return;
            }
            if (
              msg.locked &&
              typeof msg.locked.round_no === 'number' &&
              typeof msg.locked.player_id === 'string'
            ) {
              markPlayerLocked(msg.locked.round_no, msg.locked.player_id);
              return;
            }
          }
          applyEvent(event, payload);
        },
        onPresenceSync: () => {
          if (active) void pullSnapshot();
        },
        onStatus: (status) => {
          if (!active) return;
          if (status === 'SUBSCRIBED') {
            const wasRetrying = attemptRef.current > 0;
            attemptRef.current = 0;
            setReconnecting(false);
            if (wasRetrying) void pullSnapshot();
            return;
          }
          if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
            setReconnecting(true);
            const delayIndex = Math.min(attemptRef.current, RECONNECT_BACKOFF_MS.length - 1);
            const delayMs = RECONNECT_BACKOFF_MS[delayIndex] ?? 8000;
            attemptRef.current += 1;
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(() => {
              if (!active) return;
              void sub?.unsubscribe();
              connect();
            }, delayMs);
          }
        },
      });
      subRef.current = sub;
    };

    connect();

    const appSub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active' && active) {
        void pullSnapshot();
      }
    });

    return () => {
      active = false;
      subRef.current = null;
      if (retryTimer) clearTimeout(retryTimer);
      appSub.remove();
      void sub?.unsubscribe();
    };
  }, [roomId, client, fetchSnapshot, applyEvent, applySnapshot, markPlayerLocked, setReconnecting]);

  useEffect(() => {
    if (!roomId || deadlineMs === null) return;
    const waitMs = Math.max(0, deadlineMs - Date.now()) + SNAPSHOT_DEADLINE_MS;
    const timer = setTimeout(() => {
      void fetchSnapshot(roomId)
        .then((snapshot) => applySnapshot(snapshot))
        .catch(() => {});
    }, waitMs);
    return () => {
      clearTimeout(timer);
    };
  }, [roomId, deadlineMs, fetchSnapshot, applySnapshot]);

  return {
    notifyRoomRefresh: () => {
      void subRef.current?.broadcastRoomRefresh().catch(() => {});
    },
    notifyPlayerLocked: (roundNo: number, playerId: string) => {
      void subRef.current?.broadcastPlayerLocked(roundNo, playerId).catch(() => {});
    },
  };
}

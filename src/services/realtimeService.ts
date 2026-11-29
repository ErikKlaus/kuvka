import { REALTIME_EVENTS, roomChannel } from '@game/realtimeEvents';
import type { RealtimeEventName } from '@game/realtimeEvents';

export interface RealtimeChannelLike {
  readonly on: (
    type: 'broadcast' | 'presence',
    filter: Record<string, unknown>,
    callback: (payload: { payload?: unknown }) => void,
  ) => RealtimeChannelLike;
  readonly subscribe: (callback?: (status: string) => void) => RealtimeChannelLike;
  readonly send: (message: {
    type: 'broadcast';
    event: string;
    payload: unknown;
  }) => Promise<unknown>;
  readonly unsubscribe: () => Promise<unknown>;
}

export interface RealtimeClientLike {
  readonly channel: (
    name: string,
    opts?: { config?: { private?: boolean } },
  ) => RealtimeChannelLike;
}

export interface RoomSubscriptionHandlers {
  readonly onEvent: (event: RealtimeEventName, payload: unknown) => void;
  readonly onStatus?: (status: string) => void;
  readonly onPresenceSync?: () => void;
}

export interface RoomSubscription {
  readonly broadcastRoomRefresh: () => Promise<void>;
  readonly broadcastPlayerLocked: (roundNo: number, playerId: string) => Promise<void>;
  readonly broadcastArcadeScore: (payload: unknown) => Promise<void>;
  readonly unsubscribe: () => Promise<void>;
}

const SERVER_EVENTS: readonly RealtimeEventName[] = [
  REALTIME_EVENTS.roomState,
  REALTIME_EVENTS.roundStarted,
  REALTIME_EVENTS.roundClosed,
  REALTIME_EVENTS.gameFinished,
  REALTIME_EVENTS.arcadeScores,
];

// Berlangganan satu channel privat WebSocket per room untuk semua event gim dan presence.
export function subscribeRoomChannel(
  client: RealtimeClientLike,
  roomId: string,
  handlers: RoomSubscriptionHandlers,
): RoomSubscription {
  const ch = client.channel(roomChannel(roomId), { config: { private: true } });

  for (const event of SERVER_EVENTS) {
    ch.on('broadcast', { event }, (msg) => {
      handlers.onEvent(event, msg.payload);
    });
  }

  ch.on('presence', { event: 'sync' }, () => {
    handlers.onPresenceSync?.();
  });

  ch.subscribe((status) => {
    handlers.onStatus?.(status);
  });

  return {
    async broadcastRoomRefresh(): Promise<void> {
      await ch.send({
        type: 'broadcast',
        event: REALTIME_EVENTS.roomState,
        payload: { refresh: true },
      });
    },
    async broadcastPlayerLocked(roundNo: number, playerId: string): Promise<void> {
      await ch.send({
        type: 'broadcast',
        event: REALTIME_EVENTS.roomState,
        payload: { locked: { round_no: roundNo, player_id: playerId } },
      });
    },
    async broadcastArcadeScore(payload: unknown): Promise<void> {
      await ch.send({
        type: 'broadcast',
        event: REALTIME_EVENTS.arcadeScores,
        payload,
      });
    },
    async unsubscribe(): Promise<void> {
      await ch.unsubscribe();
    },
  };
}

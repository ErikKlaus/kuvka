import { create } from 'zustand';

import { REALTIME_EVENTS, isStaleEvent } from '@game/realtimeEvents';
import type {
  GameFinishedPayload,
  RealtimeEventName,
  RoundClosedPayload,
  RoundStartedPayload,
} from '@game/realtimeEvents';
import { canStartGame } from '@game/settingsValidator';
import type { StartCheckResult } from '@game/settingsValidator';
import type { RoomSnapshot } from '@services/roomService';

export interface RoomStoreState {
  readonly room: RoomSnapshot | null;
  readonly activeRound: RoundStartedPayload | null;
  readonly lockedPlayerIds: readonly string[];
  readonly lastRoundResult: RoundClosedPayload | null;
  readonly finalResult: GameFinishedPayload | null;
  readonly isReconnecting: boolean;
  readonly applySnapshot: (snapshot: RoomSnapshot) => void;
  readonly applyEvent: (event: RealtimeEventName, payload: unknown) => void;
  readonly markPlayerLocked: (roundNo: number, playerId: string) => void;
  readonly setReconnecting: (reconnecting: boolean) => void;
  readonly clearRoom: () => void;
}

// Store Zustand state room, ronde aktif, status locked-in pemain, dan hasil pertandingan dengan penjagaan event basi.
export const useRoomStore = create<RoomStoreState>((set, get) => ({
  room: null,
  activeRound: null,
  lockedPlayerIds: [],
  lastRoundResult: null,
  finalResult: null,
  isReconnecting: false,

  applySnapshot: (snapshot) => {
    set({
      room: snapshot,
      ...(snapshot.status === 'LOBBY'
        ? { activeRound: null, lockedPlayerIds: [], lastRoundResult: null, finalResult: null }
        : {}),
    });
  },

  markPlayerLocked: (roundNo, playerId) => {
    set((state) => {
      if (state.activeRound && state.activeRound.round_no !== roundNo) return state;
      if (state.lockedPlayerIds.includes(playerId)) return state;
      return { lockedPlayerIds: [...state.lockedPlayerIds, playerId] };
    });
  },

  applyEvent: (event, payload) => {
    const currentRound = get().room?.roundNo ?? 0;

    if (event === REALTIME_EVENTS.roomState) {
      const incoming = payload as Partial<RoomSnapshot> | null;
      if (incoming && typeof incoming.roomId === 'string' && Array.isArray(incoming.players)) {
        get().applySnapshot(incoming as RoomSnapshot);
      } else if (incoming?.settings) {
        set((state) => ({
          room: state.room ? { ...state.room, settings: incoming.settings! } : state.room,
        }));
      }
      return;
    }

    const withRound = payload as { round_no?: number };
    if (typeof withRound.round_no === 'number' && isStaleEvent(withRound.round_no, currentRound)) {
      return;
    }

    if (event === REALTIME_EVENTS.roundStarted) {
      const started = payload as RoundStartedPayload;
      set((state) => ({
        activeRound: started,
        lockedPlayerIds: [],
        lastRoundResult: null,
        room: state.room
          ? { ...state.room, status: 'QUESTION', roundNo: started.round_no }
          : state.room,
      }));
      return;
    }

    if (event === REALTIME_EVENTS.roundClosed) {
      const closed = payload as RoundClosedPayload;
      const scoreByPlayer = new Map(closed.standings.map((s) => [s.player_id, s.score]));
      set((state) => ({
        lastRoundResult: closed,
        room: state.room
          ? {
              ...state.room,
              status: 'REVEAL',
              roundNo: closed.round_no,
              players: state.room.players.map((p) => ({
                ...p,
                score: scoreByPlayer.get(p.id) ?? p.score,
                lives: closed.lives[p.id] ?? p.lives,
              })),
            }
          : state.room,
      }));
      return;
    }

    if (event === REALTIME_EVENTS.gameFinished) {
      const finished = payload as GameFinishedPayload;
      const scoreByPlayer = new Map(finished.standings.map((s) => [s.player_id, s.score]));
      set((state) => ({
        finalResult: finished,
        room: state.room
          ? {
              ...state.room,
              status: 'FINISHED',
              roundNo: finished.round_no,
              players: state.room.players.map((p) => ({
                ...p,
                score: scoreByPlayer.get(p.id) ?? p.score,
              })),
            }
          : state.room,
      }));
    }
  },

  setReconnecting: (isReconnecting) => set({ isReconnecting }),

  clearRoom: () =>
    set({
      room: null,
      activeRound: null,
      lockedPlayerIds: [],
      lastRoundResult: null,
      finalResult: null,
      isReconnecting: false,
    }),
}));

// Selector daftar periksa syarat mulai pertandingan memakai canStartGame dari @game. O(n)
export function selectStartChecklist(state: RoomStoreState): StartCheckResult {
  if (!state.room) {
    return { canStart: false, reasons: ['NOT_ENOUGH_PLAYERS'] };
  }
  return canStartGame({
    settings: state.room.settings,
    players: state.room.players.map((p) => ({
      id: p.id,
      isBot: p.isBot,
      isReady: p.isReady,
      team: p.team,
    })),
    availableQuestions: state.room.availableQuestions,
  });
}

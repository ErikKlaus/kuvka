import { REALTIME_EVENTS } from '@game/realtimeEvents';
import { defaultSettingsFor } from '@game/roomSettings';
import type { RoomSnapshot } from '@services/roomService';
import { selectStartChecklist, useRoomStore } from './useRoomStore';

const BASE_SNAPSHOT: RoomSnapshot = {
  roomId: 'r1',
  code: 'ABC234',
  hostId: 'u1',
  status: 'LOBBY',
  roundNo: 2,
  settings: defaultSettingsFor('SPEED_BATTLE'),
  players: [
    {
      id: 'p1',
      userId: 'u1',
      displayName: 'Sari',
      avatarColor: 'pink',
      isBot: false,
      team: 'A',
      score: 0,
      lives: 3,
      isReady: true,
      lastSeenAtMs: Date.now(),
    },
    {
      id: 'p2',
      userId: 'u2',
      displayName: 'Dimas',
      avatarColor: 'periwinkle',
      isBot: false,
      team: 'A',
      score: 0,
      lives: 3,
      isReady: false,
      lastSeenAtMs: Date.now(),
    },
  ],
  availableQuestions: 20,
};

describe('useRoomStore', () => {
  beforeEach(() => {
    useRoomStore.getState().clearRoom();
  });

  it('replaces state on snapshot and ignores an event with an older round_no', () => {
    useRoomStore.getState().applySnapshot(BASE_SNAPSHOT);
    expect(useRoomStore.getState().room?.code).toBe('ABC234');

    useRoomStore.getState().applyEvent(REALTIME_EVENTS.roundStarted, {
      round_no: 1,
      question_id: 'old-q',
      context: null,
      text: 'Old?',
      choices: [],
      image_path: null,
      answers_open_ms: 0,
      deadline_ms: 1000,
      server_now_ms: 0,
      responder_ids: [],
      bot_lock_ms: {},
    });
    expect(useRoomStore.getState().activeRound).toBeNull();

    useRoomStore.getState().applyEvent(REALTIME_EVENTS.roundStarted, {
      round_no: 2,
      question_id: 'q2',
      context: null,
      text: 'Ibu kota Jepang?',
      choices: [],
      image_path: null,
      answers_open_ms: 0,
      deadline_ms: 10000,
      server_now_ms: 0,
      responder_ids: ['p1', 'p2'],
      bot_lock_ms: {},
    });
    expect(useRoomStore.getState().activeRound?.question_id).toBe('q2');
  });

  it('selectStartChecklist returns unmet reasons', () => {
    useRoomStore.getState().applySnapshot(BASE_SNAPSHOT);
    const checklist = selectStartChecklist(useRoomStore.getState());
    expect(checklist.canStart).toBe(false);
    expect(checklist.reasons).toContain('NOT_ALL_READY');
  });

  it('merges partial room.state settings without wiping roomId or players', () => {
    useRoomStore.getState().applySnapshot(BASE_SNAPSHOT);
    useRoomStore.getState().applyEvent(REALTIME_EVENTS.roomState, {
      round_no: 0,
      settings: { ...BASE_SNAPSHOT.settings, rounds: 5 },
    });
    const room = useRoomStore.getState().room;
    expect(room?.roomId).toBe(BASE_SNAPSHOT.roomId);
    expect(room?.players).toHaveLength(BASE_SNAPSHOT.players.length);
    expect(room?.settings.rounds).toBe(5);
  });
});

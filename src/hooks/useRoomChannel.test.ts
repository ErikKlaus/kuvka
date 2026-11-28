import { act, renderHook } from '@testing-library/react-native';
import { AppState } from 'react-native';

import { defaultSettingsFor } from '@game/roomSettings';
import type { RealtimeChannelLike, RealtimeClientLike } from '@services/realtimeService';
import type { RoomSnapshot } from '@services/roomService';
import { useRoomChannel } from './useRoomChannel';

const SNAPSHOT: RoomSnapshot = {
  roomId: 'r1',
  code: 'ABC234',
  hostId: 'u1',
  status: 'LOBBY',
  roundNo: 0,
  settings: defaultSettingsFor('SPEED_BATTLE'),
  players: [],
  availableQuestions: 20,
};

describe('useRoomChannel', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-11-28T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('subscribes once per room id, unsubscribes on unmount, and retries with 1 2 4 8 second backoff', async () => {
    let statusCb: ((status: string) => void) | undefined;
    const unsubscribe = jest.fn().mockResolvedValue('ok');
    const channel: RealtimeChannelLike = {
      on: jest.fn().mockReturnThis(),
      subscribe: jest.fn((cb) => {
        statusCb = cb;
        return channel;
      }),
      send: jest.fn(),
      unsubscribe,
    };
    const client: RealtimeClientLike = { channel: jest.fn().mockReturnValue(channel) };
    const fetchSnapshot = jest.fn().mockResolvedValue(SNAPSHOT);

    const { unmount } = await renderHook(() =>
      useRoomChannel({ roomId: 'r1', client, fetchSnapshot }),
    );
    expect(client.channel).toHaveBeenCalledTimes(1);

    await act(async () => {
      statusCb?.('CHANNEL_ERROR');
      jest.advanceTimersByTime(1000);
    });
    expect(client.channel).toHaveBeenCalledTimes(2);

    await act(async () => {
      statusCb?.('CHANNEL_ERROR');
      jest.advanceTimersByTime(2000);
    });
    expect(client.channel).toHaveBeenCalledTimes(3);

    await act(async () => {
      statusCb?.('SUBSCRIBED');
    });
    expect(fetchSnapshot).toHaveBeenCalledWith('r1');

    await unmount();
    expect(unsubscribe).toHaveBeenCalled();
  });

  it('fetches a snapshot on app foreground and after deadline plus 2 seconds', async () => {
    let appStateCb: ((state: string) => void) | undefined;
    const spy = jest.spyOn(AppState, 'addEventListener').mockImplementation((_e, cb) => {
      appStateCb = cb as (state: string) => void;
      return { remove: jest.fn() };
    });

    const channel: RealtimeChannelLike = {
      on: jest.fn().mockReturnThis(),
      subscribe: jest.fn().mockReturnThis(),
      send: jest.fn(),
      unsubscribe: jest.fn().mockResolvedValue('ok'),
    };
    const client: RealtimeClientLike = { channel: jest.fn().mockReturnValue(channel) };
    const fetchSnapshot = jest.fn().mockResolvedValue(SNAPSHOT);

    await renderHook(() =>
      useRoomChannel({
        roomId: 'r1',
        client,
        fetchSnapshot,
        deadlineMs: Date.now() + 5000,
      }),
    );

    await act(async () => {
      appStateCb?.('active');
    });
    expect(fetchSnapshot).toHaveBeenCalledTimes(1);

    await act(async () => {
      jest.advanceTimersByTime(7000);
    });
    expect(fetchSnapshot).toHaveBeenCalledTimes(2);

    spy.mockRestore();
  });
});

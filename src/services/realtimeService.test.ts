import { subscribeRoomChannel } from './realtimeService';
import type { RealtimeChannelLike, RealtimeClientLike } from './realtimeService';

describe('realtimeService', () => {
  it('subscribes to private room channel and calls unsubscribe on close', async () => {
    const unsubscribe = jest.fn().mockResolvedValue('ok');
    const send = jest.fn().mockResolvedValue('ok');
    const subscribe = jest.fn((cb?: (status: string) => void) => {
      cb?.('SUBSCRIBED');
      return channel;
    });
    const channel: RealtimeChannelLike = {
      on: jest.fn().mockReturnThis(),
      subscribe,
      send,
      unsubscribe,
    };
    const client: RealtimeClientLike = {
      channel: jest.fn().mockReturnValue(channel),
    };

    const onStatus = jest.fn();
    const sub = subscribeRoomChannel(client, 'room-42', {
      onEvent: jest.fn(),
      onStatus,
    });

    expect(client.channel).toHaveBeenCalledWith('room:room-42', { config: { private: true } });
    expect(onStatus).toHaveBeenCalledWith('SUBSCRIBED');

    await sub.unsubscribe();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});

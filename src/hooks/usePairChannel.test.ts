import { renderHook } from '@testing-library/react-native';

import type { RealtimeClientLike } from '@services/realtimeService';
import { usePairChannel } from './usePairChannel';

describe('usePairChannel', () => {
  it('berlangganan channel pasangan dan memanggil unsubscribe saat unmount', async () => {
    const unsubscribe = jest.fn().mockResolvedValue(undefined);
    const fakeChannel = {
      on: jest.fn().mockReturnThis(),
      subscribe: jest.fn().mockReturnThis(),
      send: jest.fn().mockResolvedValue(undefined),
      unsubscribe,
    };
    const channel = jest.fn().mockReturnValue(fakeChannel);
    const client: RealtimeClientLike = { channel };

    const { unmount } = await renderHook(() =>
      usePairChannel({
        roomId: 'r1',
        team: 'A',
        client,
        onDetail: jest.fn(),
      }),
    );

    expect(channel).toHaveBeenCalledWith('room:r1:team:A');
    expect(fakeChannel.subscribe).toHaveBeenCalledTimes(1);

    await unmount();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});

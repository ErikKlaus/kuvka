import { act, renderHook } from '@testing-library/react-native';
import { AppState } from 'react-native';

import { useHeartbeat } from './useHeartbeat';

describe('useHeartbeat', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('sends every 10 seconds and stops in background', async () => {
    let appStateCb: ((state: string) => void) | undefined;
    const spy = jest.spyOn(AppState, 'addEventListener').mockImplementation((_e, cb) => {
      appStateCb = cb as (state: string) => void;
      return { remove: jest.fn() };
    });

    const onBeat = jest.fn().mockResolvedValue(undefined);
    await renderHook(() => useHeartbeat({ roomId: 'r1', onBeat }));

    await act(async () => {
      jest.advanceTimersByTime(10000);
    });
    expect(onBeat).toHaveBeenCalledTimes(1);

    await act(async () => {
      appStateCb?.('background');
      jest.advanceTimersByTime(20000);
    });
    expect(onBeat).toHaveBeenCalledTimes(1);

    spy.mockRestore();
  });
});

import { act, renderHook } from '@testing-library/react-native';

import { useRoundTimer } from './useRoundTimer';

describe('useRoundTimer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(100_000);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('memisahkan fase waktu baca dan memanggil onExpire tepat sekali saat tenggat habis', async () => {
    const onExpire = jest.fn();
    const { result } = await renderHook(() =>
      useRoundTimer({
        answersOpenMs: 103_000,
        deadlineMs: 108_000,
        onExpire,
      }),
    );

    expect(result.current.isReading).toBe(true);
    expect(result.current.progress).toBe(1);
    expect(onExpire).not.toHaveBeenCalled();

    await act(async () => {
      jest.advanceTimersByTime(4000);
    });
    expect(result.current.isReading).toBe(false);
    expect(result.current.isExpired).toBe(false);

    await act(async () => {
      jest.advanceTimersByTime(5000);
    });
    expect(result.current.isExpired).toBe(true);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });
});

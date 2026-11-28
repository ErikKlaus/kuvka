import { act, renderHook } from '@testing-library/react-native';

import { useCountdown } from './useCountdown';

describe('useCountdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-11-28T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('ticks once per second', async () => {
    const deadlineMs = Date.now() + 3000;
    const { result } = await renderHook(() => useCountdown({ deadlineMs }));

    expect(result.current).toBe(3);

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current).toBe(2);

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current).toBe(1);
  });

  it('clears the timer on unmount', async () => {
    const clearSpy = jest.spyOn(global, 'clearInterval');
    const { unmount } = await renderHook(() => useCountdown({ deadlineMs: Date.now() + 5000 }));

    await unmount();
    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});

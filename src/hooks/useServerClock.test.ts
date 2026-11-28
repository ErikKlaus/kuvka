import { renderHook } from '@testing-library/react-native';

import { computeRemainingMs, useServerClock } from './useServerClock';

describe('useServerClock', () => {
  it('computes remaining time from deadline_ms and the server offset', async () => {
    const receivedAtMs = 100000;
    const serverNowMs = 105000;
    const { result } = await renderHook(() => useServerClock(serverNowMs, receivedAtMs));

    expect(result.current).toBe(5000);
    expect(computeRemainingMs(115000, 102000, result.current)).toBe(8000);
  });
});

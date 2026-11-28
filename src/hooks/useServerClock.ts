import { useMemo } from 'react';

// Hitung selisih jam server terhadap jam perangkat saat event diterima. O(1)
export function computeServerOffsetMs(serverNowMs: number, localNowMs: number): number {
  return serverNowMs - localNowMs;
}

// Hitung sisa waktu ronde dalam milidetik berdasarkan deadline_ms dan selisih jam server. O(1)
export function computeRemainingMs(
  deadlineMs: number,
  localNowMs: number,
  offsetMs: number,
): number {
  return Math.max(0, deadlineMs - (localNowMs + offsetMs));
}

// Hook sinkronisasi selisih jam server dari server_now_ms.
export function useServerClock(serverNowMs: number | null, receivedAtMs: number): number {
  return useMemo(() => {
    if (serverNowMs === null) return 0;
    return computeServerOffsetMs(serverNowMs, receivedAtMs);
  }, [serverNowMs, receivedAtMs]);
}

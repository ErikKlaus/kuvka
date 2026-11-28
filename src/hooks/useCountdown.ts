import { useEffect, useState } from 'react';

import { COUNTDOWN_TEXT_INTERVAL_MS } from '@constants/app/performance';

export interface UseCountdownOptions {
  readonly deadlineMs: number | null;
  readonly serverOffsetMs?: number;
  readonly onExpire?: () => void;
}

// Hitung sisa detik dari tenggat server dan selisih jam lokal. O(1)
export function computeRemainingSeconds(
  deadlineMs: number | null,
  nowMs: number,
  serverOffsetMs = 0,
): number {
  if (deadlineMs === null) return 0;
  const remainingMs = Math.max(0, deadlineMs - (nowMs + serverOffsetMs));
  return Math.ceil(remainingMs / 1000);
}

// Hook hitung mundur satu kali per detik yang selalu membersihkan timer saat lepas.
export function useCountdown({
  deadlineMs,
  serverOffsetMs = 0,
  onExpire,
}: UseCountdownOptions): number {
  const [secondsLeft, setSecondsLeft] = useState(() =>
    computeRemainingSeconds(deadlineMs, Date.now(), serverOffsetMs),
  );

  useEffect(() => {
    if (deadlineMs === null) {
      return;
    }

    const timer = setInterval(() => {
      const next = computeRemainingSeconds(deadlineMs, Date.now(), serverOffsetMs);
      setSecondsLeft(next);
      if (next <= 0) {
        onExpire?.();
      }
    }, COUNTDOWN_TEXT_INTERVAL_MS);

    return () => {
      clearInterval(timer);
    };
  }, [deadlineMs, serverOffsetMs, onExpire]);

  return deadlineMs === null ? 0 : secondsLeft;
}

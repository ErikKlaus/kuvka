import { useEffect, useRef } from 'react';

import { useCountdown } from './useCountdown';

export interface UseRoundTimerOptions {
  readonly answersOpenMs: number;
  readonly deadlineMs: number;
  readonly serverOffsetMs?: number;
  readonly onExpire?: () => void;
}

export interface RoundTimerState {
  readonly isReading: boolean;
  readonly readSecondsLeft: number;
  readonly answerSecondsLeft: number;
  readonly progress: number;
  readonly isExpired: boolean;
}

// Hook pengatur waktu ronde: fase waktu baca Study Case, sisa detik per 1 detik, progres bilah, dan tutup otomatis.
export function useRoundTimer({
  answersOpenMs,
  deadlineMs,
  serverOffsetMs = 0,
  onExpire,
}: UseRoundTimerOptions): RoundTimerState {
  const expireCalledRef = useRef(false);
  const readSecondsLeft = useCountdown({ deadlineMs: answersOpenMs, serverOffsetMs });
  const answerSecondsLeft = useCountdown({ deadlineMs, serverOffsetMs });

  const durationSec = Math.max(1, Math.ceil((deadlineMs - answersOpenMs) / 1000));
  const isReading = readSecondsLeft > 0;
  const isExpired = !isReading && answerSecondsLeft <= 0;
  const progress = isReading ? 1 : Math.max(0, Math.min(1, answerSecondsLeft / durationSec));

  useEffect(() => {
    expireCalledRef.current = false;
  }, [deadlineMs]);

  useEffect(() => {
    if (isExpired && !expireCalledRef.current) {
      expireCalledRef.current = true;
      onExpire?.();
    }
  }, [isExpired, onExpire]);

  return {
    isReading,
    readSecondsLeft,
    answerSecondsLeft,
    progress,
    isExpired,
  };
}

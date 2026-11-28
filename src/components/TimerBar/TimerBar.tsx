import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { useCountdown } from '@hooks/useCountdown';
import { TOKENS } from '@theme/tokens';

export interface TimerBarProps {
  readonly deadlineMs: number;
  readonly durationMs: number;
  readonly serverOffsetMs?: number;
  readonly onExpire?: () => void;
  readonly testID?: string;
}

const WARNING_THRESHOLD_SECONDS = 3;
const SMOOTH_TICK_MS = 50;
const TRACK_STYLE = {
  height: 18,
  borderRadius: 9999,
  backgroundColor: TOKENS.palette['pink-100'],
} as const;
const TRACK_WARNING_STYLE = {
  height: 18,
  borderRadius: 9999,
  backgroundColor: TOKENS.palette['pink-100'],
  borderWidth: 2,
  borderColor: TOKENS.palette['pink-500'],
} as const;

// Hitung rasio sisa waktu 0 sampai 1 dari tenggat server dan selisih jam. O(1)
export function computeRemainingFraction(
  deadlineMs: number,
  durationMs: number,
  nowMs: number,
  serverOffsetMs = 0,
): number {
  if (durationMs <= 0) return 0;
  const remainingMs = Math.max(0, deadlineMs - (nowMs + serverOffsetMs));
  return Math.min(1, remainingMs / durationMs);
}

// Bilah waktu ronde 18 dp bertoken Kuvka dengan pembaruan halus 50 ms tanpa garis coklat.
export function TimerBar({
  deadlineMs,
  durationMs,
  serverOffsetMs = 0,
  onExpire,
  testID = 'timer-bar',
}: TimerBarProps) {
  const secondsLeft = useCountdown({ deadlineMs, serverOffsetMs, onExpire });
  const isWarning = secondsLeft > 0 && secondsLeft <= WARNING_THRESHOLD_SECONDS;
  const [fraction, setFraction] = useState(1);

  useEffect(() => {
    const update = () => {
      setFraction(computeRemainingFraction(deadlineMs, durationMs, Date.now(), serverOffsetMs));
    };
    update();
    const id = setInterval(update, SMOOTH_TICK_MS);
    return () => {
      clearInterval(id);
    };
  }, [deadlineMs, durationMs, serverOffsetMs]);

  const widthPercent = `${Math.round(fraction * 1000) / 10}%` as `${number}%`;
  const fillStyle = {
    width: widthPercent,
    height: '100%' as const,
    borderRadius: 9999,
    backgroundColor: isWarning ? TOKENS.palette['pink-500'] : TOKENS.palette['pink-400'],
  };

  return (
    <View
      testID={testID}
      accessibilityRole="timer"
      accessibilityLabel={COPY.accessibility.timerBar(secondsLeft)}
      className="w-full flex-row items-center gap-3"
    >
      <View
        testID={`${testID}-track`}
        style={isWarning ? TRACK_WARNING_STYLE : TRACK_STYLE}
        className="h-[18px] flex-1 overflow-hidden rounded-full bg-pink-100"
      >
        <View
          testID={`${testID}-fill`}
          style={fillStyle}
          className={`h-full rounded-full ${isWarning ? 'bg-pink-500' : 'bg-pink-400'}`}
        />
      </View>
      <Text variant="display" testID={`${testID}-seconds`} className="min-w-[32px] text-right">
        {String(secondsLeft)}
      </Text>
    </View>
  );
}

import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { useCountdown } from '@hooks/useCountdown';

export interface TimerBarProps {
  readonly deadlineMs: number;
  readonly durationMs: number;
  readonly serverOffsetMs?: number;
  readonly onExpire?: () => void;
  readonly testID?: string;
}

const WARNING_THRESHOLD_SECONDS = 3;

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

// Bilah waktu ronde berbasis tenggat server dengan penanda warna warning di bawah 3 detik.
export function TimerBar({
  deadlineMs,
  durationMs,
  serverOffsetMs = 0,
  onExpire,
  testID = 'timer-bar',
}: TimerBarProps) {
  const secondsLeft = useCountdown({ deadlineMs, serverOffsetMs, onExpire });
  const isWarning = secondsLeft > 0 && secondsLeft <= WARNING_THRESHOLD_SECONDS;
  const ratio = durationMs > 0 ? Math.min(1, Math.max(0, (secondsLeft * 1000) / durationMs)) : 0;
  const fillTransform = { transform: [{ scaleX: ratio }] };

  return (
    <View
      testID={testID}
      accessibilityRole="timer"
      accessibilityLabel={COPY.accessibility.timerBar(secondsLeft)}
      className="w-full flex-row items-center gap-3"
    >
      <View
        testID={`${testID}-track`}
        className={`h-[18px] flex-1 overflow-hidden rounded-full bg-pink-100 ${
          isWarning ? 'border-2 border-warning' : ''
        }`.trim()}
      >
        <View
          testID={`${testID}-fill`}
          style={fillTransform}
          className={`h-full w-full rounded-full ${isWarning ? 'bg-warning' : 'bg-pink-400'}`}
        />
      </View>
      <Text variant="display" testID={`${testID}-seconds`} className="min-w-[32px] text-right">
        {String(secondsLeft)}
      </Text>
    </View>
  );
}

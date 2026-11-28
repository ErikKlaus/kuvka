import { useEffect, useState } from 'react';
import { Animated, Easing, View } from 'react-native';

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

// Bilah waktu ronde berbasis tenggat server dengan animasi scaleX halus 60fps dari kiri ke kanan.
export function TimerBar({
  deadlineMs,
  durationMs,
  serverOffsetMs = 0,
  onExpire,
  testID = 'timer-bar',
}: TimerBarProps) {
  const secondsLeft = useCountdown({ deadlineMs, serverOffsetMs, onExpire });
  const isWarning = secondsLeft > 0 && secondsLeft <= WARNING_THRESHOLD_SECONDS;
  const [progress] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const now = Date.now();
    const initialRatio = computeRemainingFraction(deadlineMs, durationMs, now, serverOffsetMs);
    const remainingMs = Math.max(0, deadlineMs - (now + serverOffsetMs));

    progress.stopAnimation();
    progress.setValue(initialRatio);

    if (remainingMs <= 0 || initialRatio <= 0) return;

    const anim = Animated.timing(progress, {
      toValue: 0,
      duration: remainingMs,
      easing: Easing.linear,
      useNativeDriver: false,
    });
    anim.start();

    return () => {
      anim.stop();
    };
  }, [deadlineMs, durationMs, serverOffsetMs, progress]);

  const fillWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });
  const fillStyle = { width: fillWidth };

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
        <Animated.View
          testID={`${testID}-fill`}
          style={fillStyle}
          className={`h-full rounded-full transition-colors duration-300 ${
            isWarning ? 'bg-warning' : 'bg-pink-400'
          }`}
        />
      </View>
      <Text variant="display" testID={`${testID}-seconds`} className="min-w-[32px] text-right">
        {String(secondsLeft)}
      </Text>
    </View>
  );
}

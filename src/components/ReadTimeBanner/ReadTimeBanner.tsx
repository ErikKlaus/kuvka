import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { TimerBar } from '@components/TimerBar/TimerBar';
import { COPY } from '@copy/copy';
import { useCountdown } from '@hooks/useCountdown';

export interface ReadTimeBannerProps {
  readonly answersOpenMs: number;
  readonly deadlineMs: number;
  readonly durationMs: number;
  readonly serverOffsetMs?: number;
  readonly onReadComplete?: () => void;
  readonly onExpire?: () => void;
}

// Spanduk waktu baca Study Case periwinkle-300 yang menyembunyikan bilah waktu sampai selesai.
export function ReadTimeBanner({
  answersOpenMs,
  deadlineMs,
  durationMs,
  serverOffsetMs = 0,
  onReadComplete,
  onExpire,
}: ReadTimeBannerProps) {
  const readSecondsLeft = useCountdown({
    deadlineMs: answersOpenMs,
    serverOffsetMs,
    onExpire: onReadComplete,
  });

  if (readSecondsLeft > 0) {
    return (
      <View
        testID="read-time-banner"
        role="status"
        accessibilityLabel={COPY.accessibility.readingTimer(readSecondsLeft)}
        className="w-full flex-row items-center justify-between rounded-card bg-periwinkle-300 px-4 py-3"
      >
        <View className="flex-1 pr-3">
          <Text variant="bodyBold">{COPY.studyCase.readFirst}</Text>
          <Text variant="caption" tone="secondary">
            {COPY.studyCase.answersOpenIn(readSecondsLeft)}
          </Text>
        </View>
        <View
          testID="read-time-circle"
          className="h-[40px] w-[40px] items-center justify-center rounded-full bg-cream"
        >
          <Text variant="title">{String(readSecondsLeft)}</Text>
        </View>
      </View>
    );
  }

  return (
    <TimerBar
      deadlineMs={deadlineMs}
      durationMs={durationMs}
      serverOffsetMs={serverOffsetMs}
      onExpire={onExpire}
    />
  );
}

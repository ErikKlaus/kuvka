import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { useTheme } from '@theme/ThemeProvider';

export interface CountdownScreenProps {
  readonly onComplete: () => void;
}

const SEQUENCE = [...COPY.countdown.steps, COPY.countdown.go] as const;

// Layar hitung mundur (W4): "Get Ready!", 3, 2, 1, "Go!" lalu masuk otomatis ke soal.
export function CountdownScreen({ onComplete }: CountdownScreenProps) {
  const { isLiteMode } = useTheme();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= SEQUENCE.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (stepIndex >= SEQUENCE.length) {
      onComplete();
    }
  }, [stepIndex, onComplete]);

  return (
    <ScreenContainer variant="hero" blobVariant="countdown" testID="countdown-screen">
      <View className="flex-1 items-center justify-center gap-6">
        <Text variant="display">{COPY.countdown.getReady}</Text>
        <View
          testID="countdown-ring"
          data-lite={String(isLiteMode)}
          className="h-[220px] w-[220px] items-center justify-center rounded-full border-[10px] border-pink-400 bg-cream"
        >
          <Text variant="display" testID="countdown-value" className="text-[72px] leading-[76px]">
            {SEQUENCE[stepIndex] ?? COPY.countdown.go}
          </Text>
        </View>
        <Kuvi pose="happy" size={140} />
      </View>
    </ScreenContainer>
  );
}

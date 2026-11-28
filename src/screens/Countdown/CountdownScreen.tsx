import { useEffect, useState } from 'react';
import { View } from 'react-native';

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
      <View className="flex-1 items-center justify-center gap-8">
        <View className="rounded-full bg-cream px-4 py-1.5">
          <Text variant="caption" className="font-bold tracking-wider text-pink-500">
            SIAP-SIAP MAIN
          </Text>
        </View>
        <Text variant="display">{COPY.countdown.getReady}</Text>
        <View className="rounded-full border-2 border-cream bg-pink-100 p-3">
          <View
            testID="countdown-ring"
            data-lite={String(isLiteMode)}
            className="h-[220px] w-[220px] items-center justify-center rounded-full border-[10px] border-pink-400 bg-cream"
          >
            <Text variant="display" testID="countdown-value" className="text-[76px] leading-[80px]">
              {SEQUENCE[stepIndex] ?? COPY.countdown.go}
            </Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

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

// Layar hitung mundur (W4): "Get Ready!", 3, 2, 1, "Go!" tanpa maskot dengan angka besar dan cincin ringkas.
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
        <View className="rounded-full bg-cream px-4 py-1.5">
          <Text variant="caption" className="font-bold tracking-wider text-pink-500">
            SIAP-SIAP MAIN
          </Text>
        </View>
        <Text variant="display" className="text-4xl">
          {COPY.countdown.getReady}
        </Text>
        <View className="rounded-full border-2 border-cream bg-pink-100 p-2.5">
          <View
            testID="countdown-ring"
            data-lite={String(isLiteMode)}
            className="h-40 w-40 items-center justify-center rounded-full border-8 border-pink-400 bg-cream"
          >
            <Text variant="countdown" testID="countdown-value" className="text-center">
              {SEQUENCE[stepIndex] ?? COPY.countdown.go}
            </Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

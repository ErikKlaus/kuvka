import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { useTheme } from '@theme/ThemeProvider';
import { TOKENS } from '@theme/tokens';

export interface CountdownScreenProps {
  readonly onComplete: () => void;
}

const SEQUENCE = [...COPY.countdown.steps, COPY.countdown.go] as const;
const RING_SIZE = 180;
const RING_RADIUS = 74;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const COUNTDOWN_VALUE_STYLE = { fontSize: 68, lineHeight: 74 } as const;
const COUNTDOWN_GO_STYLE = { fontSize: 52, lineHeight: 58 } as const;

// Layar hitung mundur (W4): "Get Ready!", cincin progres SVG 180 dp dengan angka 3, 2, 1, "Go!" besar dan jelas.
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

  const currentLabel = SEQUENCE[stepIndex] ?? COPY.countdown.go;
  const isGo = currentLabel === COPY.countdown.go;
  const progress = Math.min(1, (stepIndex + 1) / SEQUENCE.length);
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <ScreenContainer variant="hero" blobVariant="countdown" testID="countdown-screen">
      <View className="flex-1 items-center justify-center gap-6 px-4">
        <View className="rounded-full bg-cream px-4 py-1.5">
          <Text variant="caption" className="font-bold tracking-wider text-pink-500">
            SIAP-SIAP MAIN
          </Text>
        </View>

        <Text variant="display" className="text-center">
          {COPY.countdown.getReady}
        </Text>

        <View
          testID="countdown-ring"
          data-lite={String(isLiteMode)}
          className="relative items-center justify-center"
        >
          <Svg width={RING_SIZE} height={RING_SIZE} viewBox="0 0 180 180" aria-hidden>
            <Circle cx="90" cy="90" r="88" fill={TOKENS.palette['pink-100']} />
            <Circle cx="90" cy="90" r={RING_RADIUS} fill={TOKENS.palette.cream} />
            <Circle
              cx="90"
              cy="90"
              r={RING_RADIUS}
              fill="none"
              stroke={TOKENS.palette['pink-200']}
              strokeWidth="12"
            />
            <Circle
              cx="90"
              cy="90"
              r={RING_RADIUS}
              fill="none"
              stroke={isGo ? TOKENS.palette.success : TOKENS.palette['pink-500']}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 90 90)"
            />
          </Svg>
          <View className="absolute inset-0 items-center justify-center">
            <Text
              variant="display"
              testID="countdown-value"
              style={isGo ? COUNTDOWN_GO_STYLE : COUNTDOWN_VALUE_STYLE}
              className="text-center text-plum-900"
            >
              {currentLabel}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-2.5">
          {COPY.countdown.steps.map((step, idx) => (
            <View
              key={step}
              className={`h-3 w-3 rounded-full ${idx <= stepIndex ? 'bg-pink-500' : 'bg-cream'}`}
            />
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
}

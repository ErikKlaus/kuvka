import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { ARCADE_SUBMIT } from '@constants/app/performance';
import { COPY } from '@copy/copy';

export interface ArcadeHudProps {
  readonly score: number;
  readonly comboMultiplier: number;
  readonly secondsLeft: number;
  readonly testID?: string;
}

const HUD_THROTTLE_MS = Math.ceil(1000 / ARCADE_SUBMIT.hudUpdateMaxPerSecond);

// HUD pil tembus pandang Arcade Rush yang membatasi pembaruan skor paling sering 4 kali per detik.
export function ArcadeHud({
  score,
  comboMultiplier,
  secondsLeft,
  testID = 'arcade-hud',
}: ArcadeHudProps) {
  const [displayedScore, setDisplayedScore] = useState(score);
  const lastUpdateRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();
    const elapsed = now - lastUpdateRef.current;
    const delay =
      lastUpdateRef.current === 0 || elapsed >= HUD_THROTTLE_MS ? 0 : HUD_THROTTLE_MS - elapsed;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      lastUpdateRef.current = Date.now();
      setDisplayedScore(score);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [score]);

  return (
    <View testID={testID} className="w-full flex-row items-center justify-between gap-2">
      <View className="h-[32px] flex-row items-center rounded-full bg-cream/85 px-3">
        <Text variant="chip" testID="arcade-hud-score">
          {`${COPY.modes.arcadeRush.score} ${displayedScore}`}
        </Text>
      </View>
      <View className="h-[32px] flex-row items-center rounded-full bg-cream/85 px-3">
        <Text variant="chip" testID="arcade-hud-combo">
          {COPY.modes.arcadeRush.combo(comboMultiplier)}
        </Text>
      </View>
      <View className="h-[32px] flex-row items-center rounded-full bg-cream/85 px-3">
        <Text variant="chip" testID="arcade-hud-time">
          {`${secondsLeft}s`}
        </Text>
      </View>
    </View>
  );
}

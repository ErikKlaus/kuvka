import { View } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export interface LivesProps {
  readonly current: number;
  readonly max: number;
  readonly testID?: string;
}

// Indikator nyawa mode Survival dengan ikon hati 20 dp terisi pink-500 dan kosong pink-200.
export function Lives({ current, max, testID = 'lives-indicator' }: LivesProps) {
  const clamped = Math.max(0, Math.min(current, max));

  return (
    <View
      testID={testID}
      accessibilityRole="text"
      accessibilityLabel={COPY.accessibility.lives(clamped, max)}
      className="h-[36px] flex-row items-center gap-1 rounded-full border-2 border-pink-200 bg-cream px-3"
    >
      {Array.from({ length: max }, (_, index) => {
        const isFilled = index < clamped;
        return (
          <Icon
            key={index}
            name="heart"
            size={20}
            color={isFilled ? TOKENS.palette['pink-500'] : TOKENS.palette['pink-200']}
            testID={isFilled ? `life-filled-${index}` : `life-empty-${index}`}
          />
        );
      })}
    </View>
  );
}

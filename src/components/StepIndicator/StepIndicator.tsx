import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface StepIndicatorProps {
  readonly current: 1 | 2;
  readonly total?: number;
  readonly testID?: string;
}

// Penanda dua langkah Heart to Heart berupa dua pil 32 kali 6 dp beserta label Step.
export function StepIndicator({
  current,
  total = 2,
  testID = 'step-indicator',
}: StepIndicatorProps) {
  return (
    <View testID={testID} className="flex-row items-center gap-2">
      <View className="flex-row items-center gap-2">
        {Array.from({ length: total }, (_, idx) => {
          const stepNo = idx + 1;
          const isActive = stepNo === current;
          return (
            <View
              key={stepNo}
              testID={`step-pill-${stepNo}`}
              accessibilityState={{ selected: isActive }}
              className={`h-[6px] w-[32px] rounded-full ${isActive ? 'bg-pink-500' : 'bg-pink-300'}`}
            />
          );
        })}
      </View>
      <Text variant="caption" tone="secondary">
        {COPY.modes.heartToHeart.step(current, total)}
      </Text>
    </View>
  );
}

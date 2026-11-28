import { View } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export interface ComparisonCardProps {
  readonly leftLabel?: string;
  readonly leftValue: string;
  readonly rightLabel: string;
  readonly rightValue: string;
  readonly matched: boolean;
  readonly stacked?: boolean;
  readonly testID?: string;
}

// Kartu perbandingan jawaban dan tebakan pasangan, berdampingan atau bertumpuk untuk jawaban panjang.
export function ComparisonCard({
  leftLabel = COPY.modes.heartToHeart.yourChoice,
  leftValue,
  rightLabel,
  rightValue,
  matched,
  stacked = false,
  testID = 'comparison-card',
}: ComparisonCardProps) {
  return (
    <View
      testID={testID}
      className={`w-full gap-3 ${stacked ? 'flex-col' : 'flex-row items-stretch'}`}
    >
      <View className="min-h-[72px] flex-1 rounded-option border border-pink-200 bg-cream p-3">
        <Text variant="caption" tone="secondary">
          {leftLabel}
        </Text>
        <Text variant="bodyBold" className="mt-1">
          {leftValue}
        </Text>
      </View>

      {matched && (
        <View testID="comparison-match-heart" className="items-center justify-center self-center">
          <Icon name="heart" size={22} color={TOKENS.palette['pink-500']} />
        </View>
      )}

      <View className="min-h-[72px] flex-1 rounded-option border border-pink-200 bg-cream p-3">
        <Text variant="caption" tone="secondary">
          {rightLabel}
        </Text>
        <Text variant="bodyBold" className="mt-1">
          {rightValue}
        </Text>
      </View>
    </View>
  );
}

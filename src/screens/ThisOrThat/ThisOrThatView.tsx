import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { ThisOrThatCard } from '@components/ThisOrThatCard/ThisOrThatCard';
import type { ThisOrThatOption } from '@components/ThisOrThatCard/ThisOrThatCard';

export interface ThisOrThatViewProps {
  readonly prompt: string;
  readonly options: readonly [ThisOrThatOption, ThisOrThatOption];
  readonly selectedId?: string | null;
  readonly isStudyCase?: boolean;
  readonly compatibilityPct?: number | null;
  readonly onSelect: (optionId: string) => void;
}

// Layar This or That (M6/S7): dua kartu bertumpuk, cip "or", dan persentase kekompakan.
export function ThisOrThatView({
  prompt,
  options,
  selectedId = null,
  isStudyCase = false,
  compatibilityPct = null,
  onSelect,
}: ThisOrThatViewProps) {
  const [top, bottom] = options;
  return (
    <View testID="this-or-that-view" className="w-full gap-4">
      <Text variant="title" className="text-center">
        {prompt}
      </Text>
      <ThisOrThatCard
        first={top}
        second={bottom}
        selectedId={selectedId}
        isStudyCase={isStudyCase}
        onSelect={onSelect}
      />
      {typeof compatibilityPct === 'number' ? (
        <Text variant="subtitle" className="text-center">
          {`Kalian ${compatibilityPct}% kompak!`}
        </Text>
      ) : null}
    </View>
  );
}

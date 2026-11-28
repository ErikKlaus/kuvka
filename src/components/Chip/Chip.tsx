import { View } from 'react-native';

import { Text } from '@components/Text/Text';

export type ChipTone =
  'default' | 'bot' | 'host' | 'ready' | 'teamA' | 'teamB' | 'category' | 'studyCase';

export interface ChipProps {
  readonly label: string;
  readonly tone?: ChipTone;
  readonly testID?: string;
}

const CHIP_BG_CLASSES: Record<ChipTone, string> = {
  default: 'bg-pink-100',
  bot: 'bg-periwinkle-300',
  host: 'bg-pink-200',
  ready: 'bg-mint-300',
  teamA: 'bg-butter-300',
  teamB: 'bg-lavender-200',
  category: 'bg-butter-300',
  studyCase: 'bg-periwinkle-300',
};

// Cip pil setinggi 24 dp dengan warna palet tetap per jenis dan teks plum-900.
export function Chip({ label, tone = 'default', testID }: ChipProps) {
  return (
    <View
      testID={testID ?? `chip-${tone}`}
      className={`h-[24px] flex-row items-center justify-center rounded-full px-2.5 ${CHIP_BG_CLASSES[tone]}`}
    >
      <Text variant="chip" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

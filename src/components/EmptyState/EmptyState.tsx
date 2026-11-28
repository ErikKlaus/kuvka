import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { Text } from '@components/Text/Text';

export interface EmptyStateProps {
  readonly title: string;
  readonly body: string;
  readonly ctaLabel: string;
  readonly onPressCta: () => void;
  readonly testID?: string;
}

// Tampilan keadaan kosong ramah (N9) untuk Gallery dan Riwayat Main dengan maskot Kuvi dan tombol aksi.
export function EmptyState({
  title,
  body,
  ctaLabel,
  onPressCta,
  testID = 'empty-state',
}: EmptyStateProps) {
  return (
    <View testID={testID} className="flex-1 items-center justify-center gap-5 px-6">
      <Kuvi pose="greeting" size={130} />
      <View className="items-center gap-2">
        <Text variant="title" className="text-center">
          {title}
        </Text>
        <Text variant="body" tone="secondary" className="text-center">
          {body}
        </Text>
      </View>
      <View className="w-full">
        <Button label={ctaLabel} onPress={onPressCta} />
      </View>
    </View>
  );
}

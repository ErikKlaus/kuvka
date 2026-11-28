import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { Text } from '@components/Text/Text';
import type { MascotPoseValue } from '@constants/design/mascotSpec';

export interface NoticeCardProps {
  readonly title: string;
  readonly body: string;
  readonly primaryLabel: string;
  readonly onPrimary: () => void;
  readonly secondaryLabel?: string;
  readonly onSecondary?: () => void;
  readonly pose?: MascotPoseValue;
  readonly code?: string | null;
  readonly testID?: string;
}

// Kartu pemberitahuan layar penuh untuk keadaan galat dan negatif dengan maskot Kuvi dan aksi utama.
export function NoticeCard({
  title,
  body,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  pose = 'greeting',
  code = null,
  testID = 'notice-card',
}: NoticeCardProps) {
  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      className="w-full items-center gap-5 rounded-card border border-pink-200 bg-cream p-6"
    >
      <Kuvi pose={pose} size={120} />
      <View className="items-center gap-2">
        <Text variant="title" className="text-center">
          {title}
        </Text>
        <Text variant="body" tone="secondary" className="text-center">
          {body}
        </Text>
        {code ? (
          <Text variant="caption" tone="secondary" className="mt-1">
            {code}
          </Text>
        ) : null}
      </View>
      <View className="w-full gap-3">
        <Button label={primaryLabel} onPress={onPrimary} />
        {secondaryLabel && onSecondary ? (
          <Button label={secondaryLabel} variant="secondary" onPress={onSecondary} />
        ) : null}
      </View>
    </View>
  );
}

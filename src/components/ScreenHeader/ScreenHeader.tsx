import { View } from 'react-native';

import { IconButton } from '@components/IconButton/IconButton';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface ScreenHeaderProps {
  readonly title: string;
  readonly onBack?: () => void;
  readonly onMenu?: () => void;
  readonly menuLabel?: string;
  readonly testID?: string;
}

// Kepala layar sederhana: tombol kembali di kiri, judul di tengah, tombol menu di kanan.
export function ScreenHeader({
  title,
  onBack,
  onMenu,
  menuLabel = COPY.settings.title,
  testID = 'screen-header',
}: ScreenHeaderProps) {
  return (
    <View
      testID={testID}
      className="min-h-[48px] w-full flex-row items-center justify-between py-2"
    >
      <View className="w-[48px]">
        {onBack ? (
          <IconButton
            icon="back"
            onPress={onBack}
            accessibilityLabel={COPY.accessibility.backButton}
            testID={`${testID}-back`}
          />
        ) : null}
      </View>

      <Text variant="title" numberOfLines={1} className="flex-1 text-center">
        {title}
      </Text>

      <View className="w-[48px] items-end">
        {onMenu ? (
          <IconButton
            icon="menu"
            onPress={onMenu}
            accessibilityLabel={menuLabel}
            testID={`${testID}-menu`}
          />
        ) : null}
      </View>
    </View>
  );
}

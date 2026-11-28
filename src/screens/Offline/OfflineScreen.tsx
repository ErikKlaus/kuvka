import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface OfflineScreenProps {
  readonly onRetry: () => void;
}

// Layar luring (N3) dengan Kuvi tidur dan tombol Coba Lagi.
export function OfflineScreen({ onRetry }: OfflineScreenProps) {
  return (
    <ScreenContainer variant="default" testID="offline-screen">
      <View className="flex-1 items-center justify-center gap-4">
        <Kuvi pose="sleeping" size={170} />
        <Text variant="title" className="text-center">
          {COPY.offline.title}
        </Text>
        <Text variant="body" tone="secondary" className="text-center">
          {COPY.offline.body}
        </Text>
        <View className="mt-4 w-full">
          <Button label={COPY.offline.retry} onPress={onRetry} testID="offline-retry-btn" />
        </View>
        <Text variant="caption" tone="secondary" className="text-center">
          {COPY.offline.autoRecover}
        </Text>
      </View>
    </ScreenContainer>
  );
}

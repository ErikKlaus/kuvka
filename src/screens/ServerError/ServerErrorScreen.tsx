import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface ServerErrorScreenProps {
  readonly onRetry: () => void;
  readonly onBackHome: () => void;
}

// Layar galat server dengan maskot Kuvi, tombol Coba Lagi, dan kembali ke Home.
export function ServerErrorScreen({ onRetry, onBackHome }: ServerErrorScreenProps) {
  return (
    <ScreenContainer variant="default" testID="server-error-screen">
      <View className="flex-1 items-center justify-center gap-6 px-4">
        <Kuvi pose="greeting" size={140} />
        <View className="items-center gap-2">
          <Text variant="title" className="text-center">
            {COPY.serverError.title}
          </Text>
          <Text variant="body" tone="secondary" className="text-center">
            {COPY.serverError.body}
          </Text>
        </View>
        <View className="w-full gap-3">
          <Button label={COPY.serverError.retry} onPress={onRetry} />
          <Button label={COPY.serverError.home} variant="secondary" onPress={onBackHome} />
        </View>
      </View>
    </ScreenContainer>
  );
}

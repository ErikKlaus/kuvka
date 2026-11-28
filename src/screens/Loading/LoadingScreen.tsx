import { View } from 'react-native';

import { LoadingDots } from '@components/LoadingDots/LoadingDots';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

// Layar memuat awal (N1) dengan Kuvi berpikir selama sesi dipulihkan.
export function LoadingScreen() {
  return (
    <ScreenContainer variant="hero" blobVariant="login" testID="loading-screen">
      <View className="flex-1 items-center justify-center gap-5">
        <View className="h-[210px] w-[210px] items-center justify-center rounded-full bg-pink-50">
          <Kuvi pose="thinking" size={170} />
        </View>
        <Text variant="title" className="text-center">
          {COPY.loading.title}
        </Text>
        <Text variant="body" tone="secondary" className="text-center">
          {COPY.loading.body}
        </Text>
        <LoadingDots />
      </View>
    </ScreenContainer>
  );
}

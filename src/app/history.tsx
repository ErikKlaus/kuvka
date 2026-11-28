import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

// Rute tipis History (tahap R5): riwayat pertandingan pemain.
export default function HistoryRoute() {
  const router = useRouter();
  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.profile.historyLink} onBack={() => router.back()} />
      <View className="flex-1 items-center justify-center px-4">
        <Text variant="body" tone="secondary" className="text-center">
          {COPY.profile.historyCount(0)}
        </Text>
      </View>
    </ScreenContainer>
  );
}

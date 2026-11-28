import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

// Rute tipis DeleteAccount (tahap R5): konfirmasi hapus akun permanen.
export default function DeleteAccountRoute() {
  const router = useRouter();
  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.settings.deleteAccount} onBack={() => router.back()} />
      <View className="flex-1 items-center justify-center px-4">
        <Text variant="body" tone="secondary" className="text-center">
          {COPY.settings.deleteAccount}
        </Text>
      </View>
    </ScreenContainer>
  );
}

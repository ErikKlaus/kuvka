import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { Text } from '@components/Text/Text';
import { ROUTE_PATHS } from '@constants/app/routes';
import { COPY } from '@copy/copy';
import { signOutSession } from '@services/authService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis Settings: pengaturan tampilan dan aksi Keluar sesi.
export default function SettingsRoute() {
  const router = useRouter();
  const signOut = useSessionStore((s) => s.signOut);

  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.settings.title} onBack={() => router.back()} />
      <View className="flex-1 justify-between py-6">
        <Text variant="body" tone="secondary">
          {COPY.settings.liteMode.description}
        </Text>
        <Button
          label={COPY.settings.signOut}
          variant="secondary"
          onPress={() => {
            void signOut(() => signOutSession(getSupabaseClient())).finally(() => {
              router.replace(ROUTE_PATHS.Login as never);
            });
          }}
        />
      </View>
    </ScreenContainer>
  );
}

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

// Rute tipis Profile: menampilkan info dasar pengguna dan aksi Keluar sesi.
export default function ProfileRoute() {
  const router = useRouter();
  const displayName = useSessionStore((s) => s.session?.displayName ?? 'Kamu');
  const signOut = useSessionStore((s) => s.signOut);

  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.profile.title} onBack={() => router.back()} />
      <View className="flex-1 justify-between py-6">
        <View className="items-center gap-2">
          <Text variant="title">{displayName}</Text>
        </View>
        <Button
          label={COPY.profile.signOut}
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

import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { ProfileScreen } from '@screens/Profile/ProfileScreen';
import { signOutSession } from '@services/authService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';
import { useDeviceSettings } from '@theme/DeviceSettingsProvider';

// Rute tipis Profile: menyambungkan ProfileScreen ke sesi, pengaturan perangkat, dan logout Google.
export default function ProfileRoute() {
  const router = useRouter();
  const displayName = useSessionStore((s) => s.session?.displayName ?? 'Kamu');
  const signOut = useSessionStore((s) => s.signOut);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const { settings, setSetting } = useDeviceSettings();

  return (
    <ProfileScreen
      displayName={displayName}
      liteMode={settings.liteMode}
      mascotMotion={settings.mascotMotion}
      onChangeLiteMode={(value) => {
        void setSetting('liteMode', value);
      }}
      onChangeMascotMotion={(value) => {
        void setSetting('mascotMotion', value);
      }}
      onOpenSettings={() => router.push(ROUTE_PATHS.Settings as never)}
      onOpenHistory={() => router.push(ROUTE_PATHS.History as never)}
      onSignOut={() => {
        clearRoom();
        void signOut(() => signOutSession(getSupabaseClient())).finally(() => {
          router.replace(ROUTE_PATHS.Login as never);
        });
      }}
      onBack={() => router.back()}
    />
  );
}

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { SegmentedControl } from '@components/SegmentedControl/SegmentedControl';
import { Switch } from '@components/Switch/Switch';
import { Text } from '@components/Text/Text';
import { ROUTE_PATHS } from '@constants/app/routes';
import { COPY } from '@copy/copy';
import { signOutSession } from '@services/authService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';
import { useDeviceSettings } from '@theme/DeviceSettingsProvider';

// Rute tipis Settings: pengaturan tampilan perangkat (Lite Mode, Gerak Maskot) dan aksi Keluar berkonfirmasi.
export default function SettingsRoute() {
  const router = useRouter();
  const signOut = useSessionStore((s) => s.signOut);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const { settings, setSetting } = useDeviceSettings();
  const [isSignOutOpen, setIsSignOutOpen] = useState(false);

  return (
    <ScreenContainer variant="default" testID="settings-screen">
      <ScreenHeader title={COPY.settings.title} onBack={() => router.back()} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 pb-8 pt-3"
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-4 rounded-card border border-pink-200 bg-cream p-5">
          <View className="gap-2">
            <Text variant="bodyBold">{COPY.settings.liteMode.label}</Text>
            <Text variant="caption" tone="secondary">
              {COPY.settings.liteMode.description}
            </Text>
            <SegmentedControl
              value={settings.liteMode}
              onChange={(value) => {
                void setSetting('liteMode', value);
              }}
              options={[
                { value: 'AUTO', label: COPY.settings.liteMode.options.auto },
                { value: 'ON', label: COPY.settings.liteMode.options.on },
                { value: 'OFF', label: COPY.settings.liteMode.options.off },
              ]}
            />
          </View>

          <View className="flex-row items-center justify-between pt-1">
            <View className="flex-1 pr-3">
              <Text variant="bodyBold">Gerak Maskot</Text>
              <Text variant="caption" tone="secondary">
                Animasi kedip lembut pada Kuvi saat tidak dalam Lite Mode.
              </Text>
            </View>
            <Switch
              value={settings.mascotMotion === 'ON'}
              onValueChange={(next) => {
                void setSetting('mascotMotion', next ? 'ON' : 'OFF');
              }}
              accessibilityLabel="Gerak Maskot"
            />
          </View>
        </View>

        <Button
          label={COPY.settings.signOut}
          variant="danger"
          onPress={() => setIsSignOutOpen(true)}
          testID="settings-signout-btn"
        />
      </ScrollView>

      <ConfirmDialog
        visible={isSignOutOpen}
        title="Keluar dari akun?"
        body="Kamu perlu masuk lagi pakai Google untuk lanjut main di Kuvka."
        safeLabel="Batal"
        destructiveLabel={COPY.settings.signOut}
        onSafe={() => setIsSignOutOpen(false)}
        onDestructive={() => {
          setIsSignOutOpen(false);
          clearRoom();
          void signOut(() => signOutSession(getSupabaseClient())).finally(() => {
            router.replace(ROUTE_PATHS.Login as never);
          });
        }}
        testID="settings-signout-dialog"
      />
    </ScreenContainer>
  );
}

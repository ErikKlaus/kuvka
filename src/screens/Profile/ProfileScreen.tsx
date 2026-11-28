import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { getInitials } from '@components/PlayerSlot/PlayerSlot';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { SegmentedControl } from '@components/SegmentedControl/SegmentedControl';
import { Switch } from '@components/Switch/Switch';
import { Text } from '@components/Text/Text';
import type { LiteModeOption, SwitchOption } from '@constants/app/deviceSettings';
import { COPY } from '@copy/copy';

export interface ProfileScreenProps {
  readonly displayName: string;
  readonly liteMode: LiteModeOption;
  readonly mascotMotion: SwitchOption;
  readonly onChangeLiteMode: (value: LiteModeOption) => void;
  readonly onChangeMascotMotion: (value: SwitchOption) => void;
  readonly onOpenSettings: () => void;
  readonly onOpenHistory: () => void;
  readonly onSignOut: () => void;
  readonly onBack: () => void;
}

const AVATAR_SIZE_STYLE = { width: 84, height: 84, borderRadius: 9999 } as const;

// Layar Profil Saya dengan avatar inisial, pengaturan cepat perangkat, riwayat, dan tombol keluar berkonfirmasi.
export function ProfileScreen({
  displayName,
  liteMode,
  mascotMotion,
  onChangeLiteMode,
  onChangeMascotMotion,
  onOpenSettings,
  onOpenHistory,
  onSignOut,
  onBack,
}: ProfileScreenProps) {
  const [isSignOutOpen, setIsSignOutOpen] = useState(false);

  return (
    <ScreenContainer variant="default" testID="profile-screen">
      <ScreenHeader title={COPY.profile.title} onBack={onBack} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 pb-8 pt-3"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center gap-3 rounded-card border border-pink-200 bg-cream p-5">
          <View
            testID="profile-avatar"
            style={AVATAR_SIZE_STYLE}
            className="items-center justify-center rounded-full border-2 border-pink-300 bg-pink-200"
          >
            <Text variant="display" className="text-plum-900">
              {getInitials(displayName)}
            </Text>
          </View>
          <View className="items-center gap-1">
            <Text variant="title" testID="profile-display-name">
              {displayName}
            </Text>
            <View className="rounded-full bg-pink-100 px-3 py-1">
              <Text variant="caption" className="font-bold text-pink-500">
                Akun Google terhubung
              </Text>
            </View>
          </View>
        </View>

        <View className="gap-4 rounded-card border border-pink-200 bg-cream p-5">
          <Text variant="bodyBold">{COPY.settings.title}</Text>

          <View className="gap-2">
            <Text variant="bodyBold">{COPY.settings.liteMode.label}</Text>
            <Text variant="caption" tone="secondary">
              {COPY.settings.liteMode.description}
            </Text>
            <SegmentedControl
              testID="profile-litemode-control"
              value={liteMode}
              onChange={onChangeLiteMode}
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
              testID="profile-mascot-motion-switch"
              value={mascotMotion === 'ON'}
              onValueChange={(next) => onChangeMascotMotion(next ? 'ON' : 'OFF')}
              accessibilityLabel="Gerak Maskot"
            />
          </View>

          <View className="gap-2.5 pt-2">
            <Button
              label="Pengaturan Lengkap"
              variant="secondary"
              onPress={onOpenSettings}
              testID="profile-settings-btn"
            />
            <Button
              label={COPY.profile.historyLink}
              variant="secondary"
              onPress={onOpenHistory}
              testID="profile-history-btn"
            />
          </View>
        </View>

        <View className="pt-2">
          <Button
            label={COPY.profile.signOut}
            variant="danger"
            onPress={() => setIsSignOutOpen(true)}
            testID="profile-signout-btn"
          />
        </View>
      </ScrollView>

      <ConfirmDialog
        visible={isSignOutOpen}
        title="Keluar dari akun?"
        body="Kamu perlu masuk lagi pakai Google untuk lanjut main di Kuvka."
        safeLabel="Batal"
        destructiveLabel={COPY.profile.signOut}
        onSafe={() => setIsSignOutOpen(false)}
        onDestructive={() => {
          setIsSignOutOpen(false);
          onSignOut();
        }}
        testID="profile-signout-dialog"
      />
    </ScreenContainer>
  );
}

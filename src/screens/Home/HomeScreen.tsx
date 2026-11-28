import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { formatPlayerRequirement } from '@components/ModeCard/ModeCard';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ShapeBuddy } from '@components/ShapeBuddy/ShapeBuddy';
import { Text } from '@components/Text/Text';
import { TextField } from '@components/TextField/TextField';
import { ModeVisuals } from '@constants/design/modeVisuals';
import { COPY } from '@copy/copy';
import type { GameMode } from '@game/gameMode';
import { isValidRoomCode } from '@game/validation';

export interface HomeScreenProps {
  readonly displayName?: string;
  readonly onCreateRoom?: (mode?: GameMode) => void;
  readonly onJoinRoom?: (code: string) => void;
  readonly onOpenGallery?: () => void;
  readonly onOpenProfile?: () => void;
  readonly joinError?: string | null;
}

const FEATURED_MODES: readonly GameMode[] = [
  'SPEED_BATTLE',
  'KNOW_YOUR_PARTNER',
  'HEART_TO_HEART',
  'THIS_OR_THAT',
  'SURVIVAL',
  'DOODLE_DATE',
];

// Layar Beranda (02) bergaya soft-pink hangat dengan Kuvi, kartu double-bezel, pratinjau mode, gabung kode, dan Gallery.
export function HomeScreen({
  displayName = 'Kamu',
  onCreateRoom,
  onJoinRoom,
  onOpenGallery,
  onOpenProfile,
  joinError = null,
}: HomeScreenProps) {
  const [code, setCode] = useState('');
  const normalizedCode = code.trim().toUpperCase();
  const isCodeValid = isValidRoomCode(normalizedCode);
  const initial = (displayName.trim()[0] ?? 'K').toUpperCase();

  return (
    <ScreenContainer variant="default" testID="home-screen">
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-5 pb-8 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1 gap-1 pr-3">
            <Text variant="display">{COPY.brand.name}</Text>
            <Text variant="subtitle" tone="secondary">
              {COPY.home.greeting(displayName)}
            </Text>
          </View>
          <Pressable
            testID="home-avatar-badge"
            accessibilityRole="button"
            accessibilityLabel="Buka profil saya"
            onPress={() => onOpenProfile?.()}
            className="h-14 w-14 items-center justify-center rounded-full border-2 border-pink-300 bg-pink-200"
          >
            <Text variant="title" className="text-plum-900">
              {initial}
            </Text>
          </Pressable>
        </View>

        <View className="rounded-[28px] border border-pink-300 bg-pink-100 p-1.5">
          <View className="gap-4 rounded-[22px] bg-pink-200 p-5">
            <View className="flex-row items-center justify-between gap-3">
              <View className="flex-1 gap-2">
                <Text variant="title">{COPY.home.inviteTitle}</Text>
                <Text variant="body" tone="secondary">
                  {COPY.home.question}
                </Text>
                <View className="flex-row flex-wrap gap-2 pt-1">
                  <View className="rounded-full bg-cream px-2.5 py-1">
                    <Text variant="caption" className="font-bold text-plum-900">
                      2–4 Pemain
                    </Text>
                  </View>
                </View>
              </View>
              <View className="h-[104px] w-[104px] items-center justify-center rounded-full border-2 border-pink-100 bg-cream">
                <Kuvi pose="happy" size={84} />
              </View>
            </View>
            <Button
              label={COPY.home.buttons.createRoom}
              onPress={() => onCreateRoom?.()}
              testID="home-create-room-btn"
            />
          </View>
        </View>

        <View className="gap-2.5" testID="home-mode-showcase">
          <View className="flex-row items-center justify-between">
            <Text variant="bodyBold">Pilih Mode Langsung</Text>
            <Text variant="caption" tone="secondary">
              Ketuk untuk bikin room
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3">
              {FEATURED_MODES.map((mode) => {
                const visual = ModeVisuals[mode];
                return (
                  <Pressable
                    key={mode}
                    testID={`home-mode-pill-${mode}`}
                    accessibilityRole="button"
                    accessibilityLabel={`Buat room ${visual.shortLabel}`}
                    onPress={() => onCreateRoom?.(mode)}
                    className="w-[132px] items-center gap-2 rounded-card border-2 border-pink-200 bg-cream p-3.5"
                  >
                    <ShapeBuddy mode={mode} size={40} />
                    <Text variant="caption" className="text-center font-bold text-plum-900">
                      {visual.shortLabel}
                    </Text>
                    <Text variant="caption" tone="secondary">
                      {formatPlayerRequirement(mode)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>

        <View className="rounded-[26px] border border-pink-200 bg-pink-100 p-1.5">
          <View className="gap-3 rounded-[20px] bg-cream p-5">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyBold">{COPY.home.joinPrompt}</Text>
              <View className="rounded-full bg-pink-100 px-2.5 py-0.5">
                <Text variant="caption" className="font-bold text-pink-500">
                  6 Karakter
                </Text>
              </View>
            </View>
            <TextField
              value={code}
              onChangeText={setCode}
              placeholder={COPY.home.roomCodePlaceholder}
              autoCapitalize="characters"
              maxLength={6}
              error={joinError}
              testID="home-code-input"
            />
            <Button
              label={COPY.home.buttons.joinRoom}
              variant="secondary"
              disabled={!isCodeValid}
              onPress={() => {
                if (isCodeValid) onJoinRoom?.(normalizedCode);
              }}
              testID="home-join-room-btn"
            />
          </View>
        </View>

        <View className="rounded-card border border-pink-200 bg-cream p-4 gap-3">
          <View className="gap-0.5">
            <Text variant="bodyBold">Galeri Kenangan</Text>
            <Text variant="caption" tone="secondary">
              Lihat koleksi gambar Doodle Date bareng pasanganmu.
            </Text>
          </View>
          <Button
            label={COPY.home.buttons.openGallery}
            variant="secondary"
            onPress={() => onOpenGallery?.()}
            testID="home-gallery-btn"
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

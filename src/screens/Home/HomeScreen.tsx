import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TextField } from '@components/TextField/TextField';
import { COPY } from '@copy/copy';
import { isValidRoomCode } from '@game/validation';

export interface HomeScreenProps {
  readonly displayName?: string;
  readonly onCreateRoom?: () => void;
  readonly onJoinRoom?: (code: string) => void;
  readonly onOpenGallery?: () => void;
  readonly joinError?: string | null;
}

// Layar Beranda (02) dengan tombol Buat Room, kolom kode room + validasi (N12), dan tautan Gallery.
export function HomeScreen({
  displayName = 'Kamu',
  onCreateRoom,
  onJoinRoom,
  onOpenGallery,
  joinError = null,
}: HomeScreenProps) {
  const [code, setCode] = useState('');
  const normalizedCode = code.trim().toUpperCase();
  const isCodeValid = isValidRoomCode(normalizedCode);

  return (
    <ScreenContainer variant="default" testID="home-screen">
      <ScrollView className="flex-1" contentContainerClassName="gap-5 py-6">
        <View className="gap-1">
          <Text variant="display">{COPY.brand.name}</Text>
          <Text variant="body" tone="secondary">
            {COPY.brand.slogan}
          </Text>
          <Text variant="subtitle" className="mt-2">
            {COPY.home.greeting(displayName)}
          </Text>
        </View>

        <View className="rounded-card bg-pink-200 p-5 gap-3">
          <Text variant="title">{COPY.home.inviteTitle}</Text>
          <Text variant="body" tone="secondary">
            {COPY.home.question}
          </Text>
          <Button
            label={COPY.home.buttons.createRoom}
            onPress={() => onCreateRoom?.()}
            testID="home-create-room-btn"
          />
        </View>

        <View className="rounded-card border border-pink-200 bg-cream p-5 gap-3">
          <Text variant="bodyBold">{COPY.home.joinPrompt}</Text>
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

        <Button
          label={COPY.home.buttons.openGallery}
          variant="secondary"
          onPress={() => onOpenGallery?.()}
          testID="home-gallery-btn"
        />
      </ScrollView>
    </ScreenContainer>
  );
}

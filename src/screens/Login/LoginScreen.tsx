import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface LoginScreenProps {
  readonly onSignInWithGoogle: () => Promise<void>;
  readonly errorCode?: string | null;
}

// Layar Login (01) dan keadaan gagal login (N2) berlatar hero pink-200 dengan maskot Kuvi.
export function LoginScreen({ onSignInWithGoogle, errorCode = null }: LoginScreenProps) {
  const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await onSignInWithGoogle();
    } finally {
      setLoading(false);
    }
  };

  if (errorCode) {
    return (
      <ScreenContainer variant="hero" blobVariant="login" testID="login-failed-screen">
        <View className="flex-1 items-center justify-between py-10">
          <View className="items-center gap-2 pt-4">
            <Text variant="display" className="text-center">
              {COPY.auth.title}
            </Text>
            <Text variant="body" tone="secondary" className="text-center">
              {COPY.auth.body}
            </Text>
          </View>

          <View className="h-[220px] w-[220px] items-center justify-center rounded-full bg-pink-50">
            <Kuvi pose="softShock" size={180} />
          </View>

          <View className="w-full items-center gap-3">
            <Button
              label={COPY.auth.retry}
              onPress={() => void handlePress()}
              loading={loading}
              testID="login-retry-btn"
            />
            <Text variant="caption" tone="secondary">
              {COPY.auth.codeLabel(errorCode)}
            </Text>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer variant="hero" blobVariant="login" testID="login-screen">
      <View className="flex-1 items-center justify-between py-10">
        <View className="items-center gap-2 pt-6">
          <Text variant="display" className="text-[48px] leading-[52px]">
            {COPY.brand.name}
          </Text>
          <Text variant="bodyBold" tone="secondary">
            {COPY.brand.slogan}
          </Text>
        </View>

        <View className="h-[260px] w-[260px] items-center justify-center rounded-full bg-pink-50">
          <Kuvi pose="greeting" size={210} />
        </View>

        <View className="w-full pb-2">
          <Button
            label={COPY.login.buttons.signInGoogle}
            onPress={() => void handlePress()}
            loading={loading}
            testID="login-google-btn"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

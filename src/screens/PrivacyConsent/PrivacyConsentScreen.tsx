import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Icon } from '@components/Icon/Icon';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TextButton } from '@components/TextButton/TextButton';
import { COPY } from '@copy/copy';

export interface PrivacyConsentScreenProps {
  readonly onAccept: () => void;
  readonly onDecline: () => void;
}

// Layar persetujuan privasi (W2): rincian data yang disimpan, tidak diambil, dan tombol setuju/tolak.
export function PrivacyConsentScreen({ onAccept, onDecline }: PrivacyConsentScreenProps) {
  const [agreed, setAgreed] = useState(false);

  return (
    <ScreenContainer variant="default" testID="privacy-consent-screen">
      <ScrollView className="flex-1" contentContainerClassName="gap-4 py-6">
        <Text variant="title">{COPY.privacyConsent.title}</Text>
        <Text variant="body" tone="secondary">
          {COPY.privacyConsent.intro}
        </Text>

        <View className="gap-3">
          {COPY.privacyConsent.items.map((item) => (
            <View key={item.title} className="rounded-card border border-pink-200 bg-cream p-4">
              <Text variant="bodyBold">{item.title}</Text>
              <Text variant="caption" tone="secondary" className="mt-1">
                {item.body}
              </Text>
            </View>
          ))}
        </View>

        <View className="rounded-card bg-lavender-200 p-4">
          <Text variant="bodyBold">{COPY.privacyConsent.notCollectedTitle}</Text>
          <Text variant="caption" tone="secondary" className="mt-1">
            {COPY.privacyConsent.notCollectedBody}
          </Text>
        </View>

        <Pressable
          testID="privacy-checkbox"
          onPress={() => setAgreed((prev) => !prev)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: agreed }}
          accessibilityLabel={COPY.privacyConsent.agreePrefix}
          className="min-h-[48px] flex-row items-center gap-3 py-2"
        >
          <View
            className={`h-6 w-6 items-center justify-center rounded-md border-2 ${
              agreed ? 'border-pink-500 bg-pink-200' : 'border-pink-300 bg-cream'
            }`}
          >
            {agreed ? <Icon name="check" size={16} /> : null}
          </View>
          <Text variant="caption" className="flex-1">
            {`${COPY.privacyConsent.agreePrefix} ${COPY.privacyConsent.privacyPolicyLink} ${COPY.privacyConsent.agreeJoiner} ${COPY.privacyConsent.termsLink}`}
          </Text>
        </Pressable>

        <View className="mt-2 gap-2">
          <Button
            label={COPY.privacyConsent.buttons.accept}
            onPress={onAccept}
            disabled={!agreed}
            testID="privacy-accept-btn"
          />
          <TextButton
            label={COPY.privacyConsent.buttons.decline}
            onPress={onDecline}
            accessibilityLabel={COPY.privacyConsent.buttons.decline}
            testID="privacy-decline-btn"
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TextButton } from '@components/TextButton/TextButton';
import { COPY } from '@copy/copy';

export interface OnboardingScreenProps {
  readonly onFinish: () => void;
}

// Layar Onboarding tiga slide (W1) dengan tombol Lewati dan Lanjut.
export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [index, setIndex] = useState(0);
  const slides = COPY.onboarding.slides;
  const current = slides[index] ?? slides[0];
  const isLast = index >= slides.length - 1;

  const handleNext = () => {
    if (isLast) {
      onFinish();
      return;
    }
    setIndex((prev) => prev + 1);
  };

  return (
    <ScreenContainer variant="default" testID="onboarding-screen">
      <View className="flex-1 justify-between py-6">
        <View className="items-end">
          <TextButton
            label={COPY.onboarding.buttons.skip}
            onPress={onFinish}
            accessibilityLabel={COPY.onboarding.buttons.skip}
            testID="onboarding-skip-btn"
          />
        </View>

        <View className="items-center gap-5 px-2">
          <Kuvi pose={index === 2 ? 'happy' : 'greeting'} size={170} />
          <Text variant="display" className="text-center">
            {current.title}
          </Text>
          <Text variant="body" tone="secondary" className="text-center">
            {current.body}
          </Text>
          <View className="flex-row gap-2 pt-2">
            {slides.map((slide, idx) => (
              <View
                key={slide.title}
                className={`h-2 rounded-full ${idx === index ? 'w-6 bg-pink-500' : 'w-2 bg-pink-200'}`}
              />
            ))}
          </View>
        </View>

        <View className="w-full">
          <Button
            label={COPY.onboarding.buttons.next}
            onPress={handleNext}
            testID="onboarding-next-btn"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

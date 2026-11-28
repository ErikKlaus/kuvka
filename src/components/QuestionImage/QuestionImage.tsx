import { useState } from 'react';
import { Image, View } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import { Text } from '@components/Text/Text';

export interface QuestionImageProps {
  readonly uri: string;
  readonly accessibilityLabel?: string;
  readonly testID?: string;
}

// Gambar soal dengan fallback aman bila gambar gagal dimuat agar ronde tetap dapat dimainkan (N10).
export function QuestionImage({
  uri,
  accessibilityLabel = 'Gambar soal',
  testID = 'question-image',
}: QuestionImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View
        testID={`${testID}-fallback`}
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel}
        className="h-44 w-full items-center justify-center gap-2 rounded-card border border-pink-200 bg-pink-100 p-4"
      >
        <Icon name="close" size={28} />
        <Text variant="caption" tone="secondary" className="text-center">
          Gambarnya belum kebuka. Kamu tetap bisa lanjut jawab ya.
        </Text>
      </View>
    );
  }

  return (
    <Image
      testID={testID}
      source={{ uri }}
      accessibilityLabel={accessibilityLabel}
      resizeMode="contain"
      onError={() => setFailed(true)}
      className="h-44 w-full rounded-card bg-cream"
    />
  );
}

import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface SpeechBubbleProps {
  readonly text?: string;
  readonly testID?: string;
}

// Gelembung ucapan maskot untuk status menunggu pemain.
export function SpeechBubble({
  text = COPY.waiting.partnerJoin,
  testID = 'speech-bubble',
}: SpeechBubbleProps) {
  return (
    <View
      testID={testID}
      className="self-center rounded-bubble border border-pink-200 bg-cream px-4 py-2.5"
    >
      <Text variant="bodyBold" className="text-center">
        {text}
      </Text>
    </View>
  );
}

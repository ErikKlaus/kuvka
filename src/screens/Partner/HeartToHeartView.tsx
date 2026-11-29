import { View } from 'react-native';

import { AnswerCard } from '@components/AnswerCard/AnswerCard';
import type { AnswerBadge } from '@components/AnswerCard/AnswerCard';
import { StepIndicator } from '@components/StepIndicator/StepIndicator';
import { Text } from '@components/Text/Text';

export interface HeartToHeartChoice {
  readonly id: string;
  readonly text: string;
}

export interface HeartToHeartViewProps {
  readonly step: 1 | 2;
  readonly questionText: string;
  readonly choices: readonly HeartToHeartChoice[];
  readonly selectedChoiceId?: string | null;
  readonly onSelect: (choiceId: string) => void;
}

const BADGES: readonly AnswerBadge[] = ['A', 'B', 'C', 'D'];

// Layar dua langkah Heart to Heart (M5): Step 1 Jawaban Kamu dan Step 2 Tebak Jawaban Pasangan.
export function HeartToHeartView({
  step,
  questionText,
  choices,
  selectedChoiceId = null,
  onSelect,
}: HeartToHeartViewProps) {
  return (
    <View testID="heart-to-heart-view" className="w-full gap-4">
      <StepIndicator current={step} total={2} />
      <Text variant="caption" tone="secondary">
        {step === 1 ? 'Jawaban Kamu' : 'Tebak Jawaban Pasangan'}
      </Text>
      <Text variant="title">{questionText}</Text>
      <View className="gap-3">
        {choices.map((choice, idx) => (
          <AnswerCard
            key={choice.id}
            badge={BADGES[idx] ?? 'A'}
            label={choice.text}
            state={
              selectedChoiceId === choice.id
                ? 'selected'
                : step === 2 && selectedChoiceId !== null
                  ? 'disabled'
                  : 'default'
            }
            onPress={() => onSelect(choice.id)}
          />
        ))}
      </View>
    </View>
  );
}

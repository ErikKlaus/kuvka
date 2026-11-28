import { ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ComparisonCard } from '@components/ComparisonCard/ComparisonCard';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface StandingRow {
  readonly id: string;
  readonly name: string;
  readonly delta: number;
  readonly total: number;
}

export interface RoundResultScreenProps {
  readonly isCorrect: boolean;
  readonly pointsGained: number;
  readonly correctAnswerText: string;
  readonly standings: readonly StandingRow[];
  readonly comparison?: {
    readonly leftValue: string;
    readonly rightLabel: string;
    readonly rightValue: string;
    readonly matched: boolean;
    readonly isLongAnswer: boolean;
  } | null;
  readonly onNext?: () => void;
}

// Layar hasil ronde (W5) dengan jawaban benar, tambahan poin, klasemen, dan kartu bertumpuk untuk teks panjang.
export function RoundResultScreen({
  isCorrect,
  pointsGained,
  correctAnswerText,
  standings,
  comparison = null,
  onNext,
}: RoundResultScreenProps) {
  return (
    <ScreenContainer variant="default" testID="round-result-screen">
      <ScrollView className="flex-1" contentContainerClassName="gap-4 py-6">
        <View className="items-center gap-1">
          <Text variant="display">{isCorrect ? COPY.results.correct : COPY.results.wrong}</Text>
          <Text variant="title" testID="round-points-gained">
            {COPY.round.gainedPoints(pointsGained)}
          </Text>
        </View>

        <View className="rounded-card border-2 border-success bg-mint-correct p-4">
          <Text variant="caption" tone="secondary">
            {COPY.results.correctAnswer}
          </Text>
          <Text variant="bodyBold" className="mt-1">
            {correctAnswerText}
          </Text>
        </View>

        {comparison ? (
          <ComparisonCard
            leftValue={comparison.leftValue}
            rightLabel={comparison.rightLabel}
            rightValue={comparison.rightValue}
            matched={comparison.matched}
            stacked={comparison.isLongAnswer}
          />
        ) : null}

        <View className="rounded-card border border-pink-200 bg-cream p-4 gap-3">
          <Text variant="bodyBold">{COPY.results.standingsTitle}</Text>
          {standings.map((row, idx) => (
            <View
              key={row.id}
              testID={`standing-row-${row.id}`}
              className="flex-row items-center justify-between"
            >
              <Text variant="bodyBold">{`${idx + 1}. ${row.name}`}</Text>
              <Text variant="body" tone="secondary">
                {`${COPY.results.pointsGained(row.delta)} · ${COPY.results.finalScore(row.total)}`}
              </Text>
            </View>
          ))}
        </View>

        {onNext ? (
          <Button label={COPY.round.nextRoundSoon} variant="secondary" onPress={onNext} />
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}

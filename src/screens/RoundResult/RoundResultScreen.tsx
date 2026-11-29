import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@components/Button/Button';
import { ComparisonCard } from '@components/ComparisonCard/ComparisonCard';
import { Icon } from '@components/Icon/Icon';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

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
  readonly headerTitle?: string;
  readonly partnerResultNode?: ReactNode;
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

const RANK_BADGE_CLASSES = ['bg-butter-300', 'bg-pink-200', 'bg-periwinkle-300', 'bg-pink-100'];

// Layar hasil ronde (W5) bergaya double-bezel dengan ekspresi Kuvi, sorotan jawaban benar, dan klasemen berperingkat.
export function RoundResultScreen({
  isCorrect,
  pointsGained,
  correctAnswerText,
  headerTitle,
  partnerResultNode = null,
  standings,
  comparison = null,
  onNext,
}: RoundResultScreenProps) {
  const hasCorrectAnswer = correctAnswerText.trim().length > 0;
  const resolvedHeader = headerTitle ?? (isCorrect ? COPY.results.correct : COPY.results.wrong);

  return (
    <ScreenContainer variant="default" testID="round-result-screen">
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 pb-8 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <View
          className={`rounded-[28px] border p-1.5 ${
            isCorrect ? 'border-mint-300 bg-mint-correct' : 'border-pink-300 bg-pink-100'
          }`}
        >
          <View
            className={`items-center gap-3 rounded-[22px] p-5 ${
              isCorrect ? 'bg-mint-correct' : 'bg-cream'
            }`}
          >
            <View className="rounded-full bg-cream px-3 py-1">
              <Text variant="caption" className="font-bold tracking-wider text-pink-500">
                RONDE SELESAI
              </Text>
            </View>
            <View className="h-[104px] w-[104px] items-center justify-center rounded-full border-2 border-pink-100 bg-cream">
              <Kuvi pose={isCorrect ? 'happy' : 'softShock'} size={84} />
            </View>
            <Text variant="display" className="text-center">
              {resolvedHeader}
            </Text>
            <View className="rounded-full border border-pink-200 bg-cream px-4 py-1.5">
              <Text variant="title" testID="round-points-gained">
                {COPY.round.gainedPoints(pointsGained)}
              </Text>
            </View>
          </View>
        </View>

        {hasCorrectAnswer ? (
          <View
            testID="correct-answer-card"
            className="flex-row items-center gap-3 rounded-card border-2 border-success bg-mint-correct p-4"
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-cream">
              <Icon name="check" size={20} color={TOKENS.palette['plum-900']} />
            </View>
            <View className="flex-1 gap-0.5">
              <Text variant="caption" tone="secondary">
                {COPY.results.correctAnswer}
              </Text>
              <Text variant="bodyBold">{correctAnswerText}</Text>
            </View>
          </View>
        ) : null}

        {partnerResultNode}

        {comparison ? (
          <ComparisonCard
            leftValue={comparison.leftValue}
            rightLabel={comparison.rightLabel}
            rightValue={comparison.rightValue}
            matched={comparison.matched}
            stacked={comparison.isLongAnswer}
          />
        ) : null}

        <View className="rounded-[26px] border border-pink-200 bg-pink-100/70 p-1.5">
          <View className="gap-2.5 rounded-[20px] bg-cream p-4">
            <Text variant="bodyBold">{COPY.results.standingsTitle}</Text>
            {standings.map((row, idx) => (
              <View
                key={row.id}
                testID={`standing-row-${row.id}`}
                className="flex-row items-center justify-between rounded-card border border-pink-100 bg-pink-50 px-3.5 py-2.5"
              >
                <View className="flex-row items-center gap-2.5">
                  <View
                    className={`h-7 w-7 items-center justify-center rounded-full ${
                      RANK_BADGE_CLASSES[idx] ?? 'bg-pink-100'
                    }`}
                  >
                    <Text variant="caption" className="font-bold text-plum-900">
                      {String(idx + 1)}
                    </Text>
                  </View>
                  <Text variant="bodyBold">{row.name}</Text>
                </View>
                <View className="flex-row items-center gap-2">
                  {row.delta > 0 ? (
                    <View className="rounded-full bg-mint-correct px-2 py-0.5">
                      <Text variant="caption" className="font-bold text-plum-900">
                        {COPY.results.pointsGained(row.delta)}
                      </Text>
                    </View>
                  ) : null}
                  <Text variant="bodyBold">{COPY.results.finalScore(row.total)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {onNext ? (
        <View className="pb-6 pt-3">
          <Button
            label={COPY.round.nextRoundSoon}
            variant="primary"
            onPress={onNext}
            testID="round-next-btn"
          />
        </View>
      ) : null}
    </ScreenContainer>
  );
}

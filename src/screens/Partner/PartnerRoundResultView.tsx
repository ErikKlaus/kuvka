import { View } from 'react-native';

import { ComparisonCard } from '@components/ComparisonCard/ComparisonCard';
import { HoldRevealButton } from '@components/HoldRevealButton/HoldRevealButton';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface PartnerRoundResultViewProps {
  readonly matched: boolean;
  readonly isPerfectSync?: boolean;
  readonly myAnswer: string;
  readonly partnerName: string;
  readonly partnerGuess: string;
  readonly isStudyCase?: boolean;
  readonly isHeld?: boolean;
  readonly holdSeconds?: number;
  readonly onHold?: () => void;
}

// Tampilan hasil ronde mode pasangan (Know Your Partner & Heart to Heart) dengan kartu perbandingan dan Tahan dulu.
export function PartnerRoundResultView({
  matched,
  isPerfectSync = false,
  myAnswer,
  partnerName,
  partnerGuess,
  isStudyCase = false,
  isHeld = false,
  holdSeconds = 30,
  onHold,
}: PartnerRoundResultViewProps) {
  const headline = isPerfectSync
    ? 'Perfect Sync!'
    : matched
      ? "It's a Match!"
      : 'Belum match, coba lagi di next round';

  return (
    <View testID="partner-round-result-view" className="w-full gap-4">
      <Text variant="title" className="text-center">
        {headline}
      </Text>

      <ComparisonCard
        leftLabel="Pilihan kamu"
        leftValue={myAnswer}
        rightLabel={`Tebakan ${partnerName}`}
        rightValue={partnerGuess}
        matched={matched}
        stacked={isStudyCase}
      />

      {!matched && isStudyCase ? (
        <View className="rounded-card border border-pink-200 bg-pink-100 p-4">
          <Text variant="bodyBold">{COPY.studyCase.differentAnswersTitle}</Text>
          <Text variant="caption" tone="secondary" className="mt-1">
            {COPY.studyCase.noWrongAnswer}
          </Text>
        </View>
      ) : null}

      {onHold ? (
        <HoldRevealButton isHeld={isHeld} remainingSeconds={holdSeconds} onHold={onHold} />
      ) : null}
    </View>
  );
}

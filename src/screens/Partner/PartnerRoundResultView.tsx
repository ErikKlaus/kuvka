import { View } from 'react-native';

import { ComparisonCard } from '@components/ComparisonCard/ComparisonCard';
import { HoldRevealButton } from '@components/HoldRevealButton/HoldRevealButton';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export type PartnerResultMode = 'KNOW_YOUR_PARTNER' | 'HEART_TO_HEART' | 'THIS_OR_THAT';

export interface PartnerRoundResultViewProps {
  readonly matched: boolean;
  readonly isPerfectSync?: boolean;
  readonly perfectSync?: boolean;
  readonly myAnswer: string;
  readonly partnerName: string;
  readonly partnerGuess: string;
  readonly partnerAnswer?: string;
  readonly myGuess?: string;
  readonly myGuessMatched?: boolean;
  readonly partnerGuessMatched?: boolean;
  readonly mode?: PartnerResultMode;
  readonly hideHeadline?: boolean;
  readonly isStudyCase?: boolean;
  readonly isHeld?: boolean;
  readonly holdSeconds?: number;
  readonly onHold?: () => void;
}

// Tampilan hasil ronde mode pasangan (KYP, Heart to Heart, dan This or That) dengan kartu perbandingan.
export function PartnerRoundResultView({
  matched,
  isPerfectSync = false,
  perfectSync = false,
  myAnswer,
  partnerName,
  partnerGuess,
  partnerAnswer,
  myGuess,
  myGuessMatched,
  partnerGuessMatched,
  mode,
  hideHeadline = false,
  isStudyCase = false,
  isHeld = false,
  holdSeconds = 30,
  onHold,
}: PartnerRoundResultViewProps) {
  const isSync = Boolean(isPerfectSync || perfectSync);
  const isThisOrThat = mode === 'THIS_OR_THAT';
  const isDualDirection = !isThisOrThat && partnerAnswer !== undefined && myGuess !== undefined;
  const firstMatched = partnerGuessMatched ?? matched;
  const secondMatched = myGuessMatched ?? matched;
  const anyMatched = isDualDirection ? firstMatched || secondMatched : matched;

  const headline = isThisOrThat
    ? matched
      ? "It's a Match!"
      : 'Beda selera'
    : isSync
      ? 'Perfect Sync!'
      : anyMatched
        ? "It's a Match!"
        : 'Belum match';

  return (
    <View testID="partner-round-result-view" className="w-full gap-4">
      {!hideHeadline ? (
        <Text variant="title" className="text-center">
          {headline}
        </Text>
      ) : null}

      {isSync && !isThisOrThat ? (
        <View
          testID="perfect-sync-badge"
          className="self-center rounded-full border border-mint-300 bg-mint-correct px-3.5 py-1"
        >
          <Text variant="caption" className="font-bold text-plum-900">
            Perfect Sync! +50
          </Text>
        </View>
      ) : null}

      {isThisOrThat ? (
        <ComparisonCard
          testID="comparison-card"
          leftLabel={COPY.modes.heartToHeart.yourChoice}
          leftValue={myAnswer}
          rightLabel={COPY.modes.heartToHeart.partnerChoice(partnerName)}
          rightValue={partnerAnswer ?? partnerGuess}
          matched={matched}
          stacked={isStudyCase}
        />
      ) : isDualDirection ? (
        <View className="w-full gap-3">
          <View className="gap-2.5 rounded-card border border-pink-200 bg-pink-50 p-3.5">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyBold">{COPY.modes.heartToHeart.aboutYou}</Text>
              <View
                className={`rounded-full px-2.5 py-0.5 ${
                  firstMatched ? 'bg-mint-correct' : 'bg-pink-100'
                }`}
              >
                <Text variant="caption" className="font-bold text-plum-900">
                  {firstMatched ? "It's a Match!" : 'Belum match'}
                </Text>
              </View>
            </View>
            <ComparisonCard
              testID="comparison-card-self"
              leftLabel={COPY.modes.heartToHeart.yourChoice}
              leftValue={myAnswer}
              rightLabel={COPY.modes.heartToHeart.partnerGuess(partnerName)}
              rightValue={partnerGuess}
              matched={firstMatched}
              stacked={isStudyCase}
            />
          </View>

          <View className="gap-2.5 rounded-card border border-pink-200 bg-pink-50 p-3.5">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyBold">{COPY.modes.heartToHeart.aboutPartner(partnerName)}</Text>
              <View
                className={`rounded-full px-2.5 py-0.5 ${
                  secondMatched ? 'bg-mint-correct' : 'bg-pink-100'
                }`}
              >
                <Text variant="caption" className="font-bold text-plum-900">
                  {secondMatched ? "It's a Match!" : 'Belum match'}
                </Text>
              </View>
            </View>
            <ComparisonCard
              testID="comparison-card-partner"
              leftLabel={COPY.modes.heartToHeart.partnerChoice(partnerName)}
              leftValue={partnerAnswer}
              rightLabel={COPY.modes.heartToHeart.yourGuess}
              rightValue={myGuess}
              matched={secondMatched}
              stacked={isStudyCase}
            />
          </View>
        </View>
      ) : (
        <ComparisonCard
          leftLabel={COPY.modes.heartToHeart.yourChoice}
          leftValue={myAnswer}
          rightLabel={COPY.modes.heartToHeart.partnerGuess(partnerName)}
          rightValue={partnerGuess}
          matched={firstMatched}
          stacked={isStudyCase}
        />
      )}

      {!anyMatched && isStudyCase ? (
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

import { useState } from 'react';
import { View } from 'react-native';

import { AnswerCard } from '@components/AnswerCard/AnswerCard';
import type { AnswerBadge, AnswerCardState } from '@components/AnswerCard/AnswerCard';
import { Button } from '@components/Button/Button';
import { Text } from '@components/Text/Text';

export interface KnowYourPartnerChoice {
  readonly id: string;
  readonly text: string;
}

export interface KnowYourPartnerViewProps {
  readonly partnerName: string;
  readonly myQuestionText: string;
  readonly partnerQuestionText: string;
  readonly choices: readonly KnowYourPartnerChoice[];
  readonly isStudyCase?: boolean;
  readonly isReading?: boolean;
  readonly isTimeUp?: boolean;
  readonly isLocked?: boolean;
  readonly onSubmitDualAnswers: (myChoiceId: string, partnerGuessChoiceId: string) => void;
}

const BADGES: readonly AnswerBadge[] = ['A', 'B', 'C', 'D'];

// Menentukan status kartu jawaban sesuai pilihan aktif dan status kunci ronde.
function resolveCardState(
  choiceId: string,
  selectedId: string | null,
  interactionDisabled: boolean,
): AnswerCardState {
  if (selectedId === choiceId) return 'selected';
  if (interactionDisabled) return 'disabled';
  return 'default';
}

// Layar dua jawaban sekaligus Know Your Partner: jawaban diri sendiri dan prediksi pasangan.
export function KnowYourPartnerView({
  partnerName,
  myQuestionText,
  partnerQuestionText,
  choices,
  isStudyCase = false,
  isReading = false,
  isTimeUp = false,
  isLocked = false,
  onSubmitDualAnswers,
}: KnowYourPartnerViewProps) {
  const [myChoiceId, setMyChoiceId] = useState<string | null>(null);
  const [guessChoiceId, setGuessChoiceId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const locked = isLocked || submitted;
  const interactionDisabled = locked || isReading || isTimeUp;
  const canSubmit = !interactionDisabled && myChoiceId !== null && guessChoiceId !== null;

  const handleSubmit = () => {
    if (!canSubmit || myChoiceId === null || guessChoiceId === null) return;
    setSubmitted(true);
    onSubmitDualAnswers(myChoiceId, guessChoiceId);
  };

  return (
    <View testID="know-your-partner-view" className="w-full gap-4">
      <View className="gap-3 rounded-card border border-pink-200 bg-cream p-4">
        <View className="flex-row items-center justify-between">
          <View className="rounded-full bg-pink-200 px-3.5 py-1">
            <Text variant="caption" className="font-sans-bold text-plum-900">
              Jawaban Kamu
            </Text>
          </View>
          <Text variant="caption" tone="secondary">
            1/2
          </Text>
        </View>
        <Text variant={isStudyCase ? 'studyCaseQuestion' : 'title'}>{myQuestionText}</Text>
        <View className="gap-2.5">
          {choices.map((choice, idx) => {
            const badge = BADGES[idx] ?? 'A';
            return (
              <AnswerCard
                key={`my-${choice.id}`}
                testID={`kyp-my-card-${badge}`}
                badge={badge}
                label={choice.text}
                isStudyCase={isStudyCase}
                state={resolveCardState(choice.id, myChoiceId, interactionDisabled)}
                onPress={() => {
                  if (interactionDisabled) return;
                  setMyChoiceId(choice.id);
                }}
              />
            );
          })}
        </View>
      </View>

      <View className="gap-3 rounded-card border border-pink-200 bg-cream p-4">
        <View className="flex-row items-center justify-between">
          <View className="rounded-full bg-periwinkle-300 px-3.5 py-1">
            <Text variant="caption" className="font-sans-bold text-plum-900">
              {`Prediksi Jawaban ${partnerName}`}
            </Text>
          </View>
          <Text variant="caption" tone="secondary">
            2/2
          </Text>
        </View>
        <Text variant={isStudyCase ? 'studyCaseQuestion' : 'title'}>{partnerQuestionText}</Text>
        <View className="gap-2.5">
          {choices.map((choice, idx) => {
            const badge = BADGES[idx] ?? 'A';
            return (
              <AnswerCard
                key={`guess-${choice.id}`}
                testID={`kyp-guess-card-${badge}`}
                badge={badge}
                label={choice.text}
                isStudyCase={isStudyCase}
                state={resolveCardState(choice.id, guessChoiceId, interactionDisabled)}
                onPress={() => {
                  if (interactionDisabled) return;
                  setGuessChoiceId(choice.id);
                }}
              />
            );
          })}
        </View>
      </View>

      {locked ? (
        <View
          testID="kyp-locked-status"
          className="items-center gap-0.5 rounded-card border border-pink-200 bg-mint-300 px-4 py-3.5"
        >
          <Text variant="bodyBold" className="text-plum-900">
            Locked in!
          </Text>
          <Text variant="caption" className="text-plum-600">
            {`Nunggu ${partnerName} ngunci jawaban...`}
          </Text>
        </View>
      ) : (
        <Button
          testID="kyp-submit-btn"
          label="Kunci 2 Jawaban"
          disabled={!canSubmit}
          onPress={handleSubmit}
        />
      )}
    </View>
  );
}

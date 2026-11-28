import { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';

import { AnswerCard } from '@components/AnswerCard/AnswerCard';
import type { AnswerBadge } from '@components/AnswerCard/AnswerCard';
import { Banner } from '@components/Banner/Banner';
import { Chip } from '@components/Chip/Chip';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { IconButton } from '@components/IconButton/IconButton';
import { ReadTimeBanner } from '@components/ReadTimeBanner/ReadTimeBanner';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TimerBar } from '@components/TimerBar/TimerBar';
import { COPY } from '@copy/copy';
import { useCountdown } from '@hooks/useCountdown';
import { useLeaveGuard } from '@hooks/useLeaveGuard';

export interface QuestionChoice {
  readonly id: string;
  readonly text: string;
}

export interface QuestionScreenProps {
  readonly roundNo: number;
  readonly totalRounds: number;
  readonly context?: string | null;
  readonly text: string;
  readonly choices: readonly QuestionChoice[];
  readonly imageUrl?: string | null;
  readonly isStudyCase?: boolean;
  readonly answersOpenMs: number;
  readonly deadlineMs: number;
  readonly durationMs: number;
  readonly serverOffsetMs?: number;
  readonly isTimeUp?: boolean;
  readonly onSelectChoice: (choiceId: string) => void;
  readonly onExpire?: () => void;
  readonly onLeaveGame?: () => void;
}

const BADGES: readonly AnswerBadge[] = ['A', 'B', 'C', 'D'];

// Layar soal Speed Battle (M1), Study Case (S1), dan Time's Up (N7) tanpa maskot.
export function QuestionScreen({
  roundNo,
  totalRounds,
  context = null,
  text,
  choices,
  imageUrl = null,
  isStudyCase = false,
  answersOpenMs,
  deadlineMs,
  durationMs,
  serverOffsetMs = 0,
  isTimeUp = false,
  onSelectChoice,
  onExpire,
  onLeaveGame,
}: QuestionScreenProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const readSeconds = useCountdown({
    deadlineMs: isStudyCase ? answersOpenMs : null,
    serverOffsetMs,
  });
  const isReading = isStudyCase && readSeconds > 0;
  const leaveGuard = useLeaveGuard(false);

  const handleSelect = (choiceId: string) => {
    if (isReading || selectedId !== null || isTimeUp) return;
    setSelectedId(choiceId);
    onSelectChoice(choiceId);
  };

  return (
    <ScreenContainer variant="default" testID="question-screen">
      <View className="flex-1 py-4 gap-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <IconButton
              icon="back"
              accessibilityLabel="Keluar dari permainan"
              onPress={leaveGuard.openDialog}
              testID="question-leave-btn"
            />
            <Chip label={COPY.round.label(roundNo, totalRounds)} tone="default" />
          </View>
          {isStudyCase ? <Chip label={COPY.studyCase.chip} tone="studyCase" /> : null}
        </View>

        {isTimeUp ? (
          <Banner message={COPY.timeUp.banner} tone="butter" testID="times-up-banner" />
        ) : isStudyCase ? (
          <ReadTimeBanner
            answersOpenMs={answersOpenMs}
            deadlineMs={deadlineMs}
            durationMs={durationMs}
            serverOffsetMs={serverOffsetMs}
            onExpire={onExpire}
          />
        ) : (
          <TimerBar
            deadlineMs={deadlineMs}
            durationMs={durationMs}
            serverOffsetMs={serverOffsetMs}
            onExpire={onExpire}
          />
        )}

        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow gap-6 pb-8 pt-3"
          showsVerticalScrollIndicator={false}
        >
          <View className="rounded-[28px] border border-pink-200 bg-pink-100/70 p-1.5">
            <View className="min-h-[168px] justify-center gap-3 rounded-[22px] bg-cream p-6">
              {context ? (
                <View className="rounded-story bg-pink-100 p-3">
                  <Text variant="studyCaseContext">{context}</Text>
                </View>
              ) : null}

              <Text variant={isStudyCase ? 'studyCaseQuestion' : 'question'}>{text}</Text>

              {imageUrl ? (
                imageFailed ? (
                  <View
                    testID="question-image-fallback"
                    className="h-[160px] w-full rounded-story bg-pink-100"
                  />
                ) : (
                  <Image
                    testID="question-image"
                    source={{ uri: imageUrl }}
                    onError={() => setImageFailed(true)}
                    className="h-[160px] w-full rounded-story bg-pink-100"
                    resizeMode="contain"
                  />
                )
              ) : null}
            </View>
          </View>

          <View className="gap-4">
            {choices.map((choice, idx) => {
              const badge = BADGES[idx] ?? 'A';
              const state = isReading
                ? 'disabled'
                : selectedId === choice.id
                  ? 'selected'
                  : selectedId !== null || isTimeUp
                    ? 'disabled'
                    : 'default';

              return (
                <AnswerCard
                  key={choice.id}
                  badge={badge}
                  label={choice.text}
                  state={state}
                  isStudyCase={isStudyCase}
                  onPress={() => handleSelect(choice.id)}
                />
              );
            })}
          </View>
        </ScrollView>
      </View>

      <ConfirmDialog
        visible={leaveGuard.isDialogOpen}
        title={COPY.confirmations.leaveGame.title}
        body={COPY.confirmations.leaveGame.body(roundNo, 0, 'pasangan')}
        safeLabel={COPY.confirmations.leaveGame.safe}
        destructiveLabel={COPY.confirmations.leaveGame.destructive}
        onSafe={leaveGuard.closeDialog}
        onDestructive={() => {
          leaveGuard.closeDialog();
          onLeaveGame?.();
        }}
      />
    </ScreenContainer>
  );
}

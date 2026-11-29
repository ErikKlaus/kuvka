import { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';

import type { AnswerBadge } from '@components/AnswerCard/AnswerCard';
import { AnswerCard } from '@components/AnswerCard/AnswerCard';
import { Banner } from '@components/Banner/Banner';
import { Chip } from '@components/Chip/Chip';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { IconButton } from '@components/IconButton/IconButton';
import { Lives } from '@components/Lives/Lives';
import { ReadTimeBanner } from '@components/ReadTimeBanner/ReadTimeBanner';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TimerBar } from '@components/TimerBar/TimerBar';
import { COPY } from '@copy/copy';
import type { GameMode } from '@game/gameMode';
import { isUntimedMode } from '@game/partnerRules';
import { useCountdown } from '@hooks/useCountdown';
import { useLeaveGuard } from '@hooks/useLeaveGuard';
import { HeartToHeartView } from '@screens/Partner/HeartToHeartView';
import { KnowYourPartnerView } from '@screens/Partner/KnowYourPartnerView';
import { ThisOrThatView } from '@screens/ThisOrThat/ThisOrThatView';

export interface QuestionChoice {
  readonly id: string;
  readonly text: string;
}

export interface QuestionPlayerSummary {
  readonly id: string;
  readonly displayName: string;
  readonly isBot: boolean;
  readonly score: number;
  readonly lives: number;
}

export interface QuestionScreenProps {
  readonly mode?: GameMode;
  readonly modeLabel?: string;
  readonly categoryLabel?: string | null;
  readonly roleLabel?: string | null;
  readonly partnerName?: string;
  readonly partnerQuestionText?: string;
  readonly isDualLocked?: boolean;
  readonly heartToHeartStep?: 1 | 2;
  readonly heartToHeartSelectedId?: string | null;
  readonly roundNo: number;
  readonly totalRounds: number;
  readonly myScore?: number;
  readonly myLives?: number;
  readonly maxLives?: number;
  readonly currentPlayerId?: string;
  readonly players?: readonly QuestionPlayerSummary[];
  readonly lockedPlayerIds?: readonly string[];
  readonly context?: string | null;
  readonly text: string;
  readonly choices: readonly QuestionChoice[];
  readonly imageUrl?: string | null;
  readonly isStudyCase?: boolean;
  readonly answersOpenMs: number;
  readonly deadlineMs: number | null;
  readonly durationMs: number | null;
  readonly serverOffsetMs?: number;
  readonly isTimeUp?: boolean;
  readonly onSelectChoice: (choiceId: string) => void;
  readonly onSubmitDualAnswers?: (myChoiceId: string, partnerGuessChoiceId: string) => void;
  readonly onExpire?: () => void;
  readonly onLeaveGame?: () => void;
}

const BADGES: readonly AnswerBadge[] = ['A', 'B', 'C', 'D'];
const AVATAR_BG = ['bg-pink-200', 'bg-periwinkle-300', 'bg-butter-300', 'bg-mint-300'];

// Layar soal kuis sesuai desain M1 Speed Battle dan M2 Survival tanpa maskot.
export function QuestionScreen({
  mode = 'SPEED_BATTLE',
  modeLabel = 'Speed Battle',
  categoryLabel = null,
  roleLabel = null,
  partnerName = 'Pasangan',
  partnerQuestionText,
  isDualLocked = false,
  heartToHeartStep,
  heartToHeartSelectedId = null,
  roundNo,
  totalRounds,
  myScore = 0,
  myLives = 3,
  maxLives = 3,
  currentPlayerId = '',
  players = [],
  lockedPlayerIds = [],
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
  onSubmitDualAnswers,
  onExpire,
  onLeaveGame,
}: QuestionScreenProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const {
    isDialogOpen: isLeaveOpen,
    openDialog: openLeaveDialog,
    closeDialog: closeLeaveDialog,
    confirmLeave,
  } = useLeaveGuard(Boolean(onLeaveGame));
  const isUntimed = deadlineMs === null || isUntimedMode(mode);
  const effectiveTimeUp = !isUntimed && isTimeUp;
  const readSeconds = useCountdown({
    deadlineMs: !isUntimed && isStudyCase ? answersOpenMs : null,
    serverOffsetMs,
  });
  const isReading = !isUntimed && isStudyCase && readSeconds > 0;
  const isSurvival = mode === 'SURVIVAL';
  const isThisOrThat = mode === 'THIS_OR_THAT' && choices.length === 2;
  const isHeartToHeart = mode === 'HEART_TO_HEART' && heartToHeartStep !== undefined;
  const isKnowYourPartner = mode === 'KNOW_YOUR_PARTNER';

  const handleSelect = (choiceId: string) => {
    if (isReading || effectiveTimeUp) return;
    if (isHeartToHeart) {
      if (heartToHeartSelectedId !== null) return;
      onSelectChoice(choiceId);
      return;
    }
    if (selectedId !== null) return;
    setSelectedId(choiceId);
    onSelectChoice(choiceId);
  };

  const isMeLocked = selectedId !== null || Boolean(isDualLocked);
  const lockedSet = new Set(lockedPlayerIds);
  if (isMeLocked && currentPlayerId) {
    lockedSet.add(currentPlayerId);
  }
  const answeredCount = players.filter((p) => lockedSet.has(p.id)).length;
  const sortedSurvivors = [...players].sort((a, b) => b.lives - a.lives || b.score - a.score);
  const firstChoice = choices[0];
  const secondChoice = choices[1];

  return (
    <ScreenContainer variant="default" testID="question-screen">
      <View className="flex-1 gap-3.5 py-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            {onLeaveGame ? (
              <IconButton
                icon="close"
                accessibilityLabel="Keluar dari game"
                onPress={openLeaveDialog}
                testID="question-exit-btn"
              />
            ) : null}
            <Chip label={COPY.round.label(roundNo, totalRounds)} tone="default" />
          </View>
          <Text variant="caption" tone="secondary" className="font-bold">
            {modeLabel}
          </Text>
          {isSurvival ? (
            <View
              testID="question-lives-pill"
              className="rounded-full border border-pink-200 bg-cream px-3 py-1.5"
            >
              <Lives current={myLives} max={maxLives} />
            </View>
          ) : (
            <View
              testID="question-score-pill"
              className="rounded-full bg-periwinkle-300 px-3.5 py-1.5"
            >
              <Text variant="caption" className="font-bold text-plum-900">
                {COPY.results.finalScore(myScore)}
              </Text>
            </View>
          )}
        </View>

        {isStudyCase ? (
          <View className="self-start">
            <Chip label={COPY.studyCase.chip} tone="studyCase" />
          </View>
        ) : null}

        {isUntimed ? (
          <View
            testID="question-untimed-badge"
            className="self-start rounded-full border border-mint-300 bg-mint-300/60 px-3 py-1"
          >
            <Text variant="caption" className="font-bold text-plum-900">
              Tanpa timer · Jawab santai
            </Text>
          </View>
        ) : effectiveTimeUp ? (
          <Banner message={COPY.timeUp.banner} tone="butter" testID="times-up-banner" />
        ) : isStudyCase ? (
          <ReadTimeBanner
            answersOpenMs={answersOpenMs}
            deadlineMs={deadlineMs}
            durationMs={durationMs ?? 1000}
            serverOffsetMs={serverOffsetMs}
            onExpire={onExpire}
          />
        ) : (
          <TimerBar
            deadlineMs={deadlineMs}
            durationMs={durationMs ?? 1000}
            serverOffsetMs={serverOffsetMs}
            onExpire={onExpire}
          />
        )}

        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow gap-4 pb-4 pt-1"
          showsVerticalScrollIndicator={false}
        >
          {isThisOrThat && firstChoice && secondChoice ? (
            <View className="gap-4">
              {categoryLabel ? (
                <View
                  testID="question-category-pill"
                  className="self-center rounded-full bg-butter-300 px-3.5 py-1"
                >
                  <Text variant="caption" className="font-bold text-plum-900">
                    {categoryLabel}
                  </Text>
                </View>
              ) : null}
              {context ? (
                <View className="w-full rounded-story bg-pink-100 p-3">
                  <Text variant="studyCaseContext">{context}</Text>
                </View>
              ) : null}
              <ThisOrThatView
                prompt={text}
                options={[
                  { id: firstChoice.id, title: firstChoice.text },
                  { id: secondChoice.id, title: secondChoice.text },
                ]}
                selectedId={selectedId}
                isStudyCase={isStudyCase}
                onSelect={handleSelect}
              />
            </View>
          ) : isHeartToHeart && heartToHeartStep ? (
            <View className="gap-4">
              {categoryLabel ? (
                <View
                  testID="question-category-pill"
                  className="self-start rounded-full bg-butter-300 px-3.5 py-1"
                >
                  <Text variant="caption" className="font-bold text-plum-900">
                    {categoryLabel}
                  </Text>
                </View>
              ) : null}
              {context ? (
                <View className="w-full rounded-story bg-pink-100 p-3">
                  <Text variant="studyCaseContext">{context}</Text>
                </View>
              ) : null}
              <HeartToHeartView
                step={heartToHeartStep}
                questionText={text}
                choices={choices}
                selectedChoiceId={heartToHeartSelectedId}
                onSelect={handleSelect}
              />
            </View>
          ) : isKnowYourPartner ? (
            <View className="gap-4">
              {categoryLabel ? (
                <View
                  testID="question-category-pill"
                  className="self-start rounded-full bg-butter-300 px-3.5 py-1"
                >
                  <Text variant="caption" className="font-bold text-plum-900">
                    {categoryLabel}
                  </Text>
                </View>
              ) : null}
              {context ? (
                <View className="w-full rounded-story bg-pink-100 p-3">
                  <Text variant="studyCaseContext">{context}</Text>
                </View>
              ) : null}
              <KnowYourPartnerView
                partnerName={partnerName}
                myQuestionText={text}
                partnerQuestionText={partnerQuestionText ?? text}
                choices={choices}
                isStudyCase={isStudyCase}
                isReading={isReading}
                isTimeUp={effectiveTimeUp}
                isLocked={isDualLocked}
                onSubmitDualAnswers={onSubmitDualAnswers ?? (() => {})}
              />
            </View>
          ) : (
            <>
              <View className="items-center gap-3 rounded-card border border-pink-200 bg-cream px-5 py-6">
                <View className="flex-row flex-wrap items-center justify-center gap-2">
                  {categoryLabel ? (
                    <View
                      testID="question-category-pill"
                      className={`rounded-full px-3.5 py-1 ${
                        isSurvival ? 'bg-mint-300' : 'bg-butter-300'
                      }`}
                    >
                      <Text variant="caption" className="font-bold text-plum-900">
                        {categoryLabel}
                      </Text>
                    </View>
                  ) : null}
                  {roleLabel ? (
                    <View
                      testID="question-role-pill"
                      className="rounded-full bg-pink-200 px-3.5 py-1"
                    >
                      <Text variant="caption" className="font-bold text-plum-900">
                        {roleLabel}
                      </Text>
                    </View>
                  ) : null}
                </View>

                {context ? (
                  <View className="w-full rounded-story bg-pink-100 p-3">
                    <Text variant="studyCaseContext">{context}</Text>
                  </View>
                ) : null}

                <Text
                  variant={isStudyCase ? 'studyCaseQuestion' : 'question'}
                  className="text-center"
                >
                  {text}
                </Text>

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

              <View className="gap-3">
                {choices.map((choice, idx) => {
                  const badge = BADGES[idx] ?? 'A';
                  const state = isReading
                    ? 'disabled'
                    : selectedId === choice.id
                      ? 'selected'
                      : selectedId !== null || effectiveTimeUp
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
            </>
          )}

          {isSurvival && sortedSurvivors.length > 0 ? (
            <View className="gap-2 pt-2" testID="survival-players-list">
              <Text variant="caption" className="font-bold text-plum-900">
                Yang masih bertahan
              </Text>
              {sortedSurvivors.map((player, idx) => {
                const isMe = player.id === currentPlayerId;
                const isOut = player.lives <= 0;
                const initial = (player.displayName.trim()[0] ?? '?').toUpperCase();
                return (
                  <View
                    key={player.id}
                    className={`flex-row items-center justify-between rounded-option px-3.5 py-2.5 ${
                      isOut
                        ? 'border-2 border-dashed border-dashed-border bg-pink-50 opacity-70'
                        : isMe
                          ? 'bg-pink-200'
                          : 'border border-pink-200 bg-cream'
                    }`}
                  >
                    <View className="flex-row items-center gap-2.5">
                      <View
                        className={`h-[36px] w-[36px] items-center justify-center rounded-full ${
                          AVATAR_BG[idx % AVATAR_BG.length]
                        }`}
                      >
                        <Text variant="caption" className="font-bold text-plum-900">
                          {initial}
                        </Text>
                      </View>
                      <Text variant="bodyBold">{isMe ? 'Kamu' : player.displayName}</Text>
                      {player.isBot ? <Chip label={COPY.lobby.bot} tone="bot" /> : null}
                    </View>
                    <View className="flex-row items-center gap-3">
                      <Text variant="caption" tone="secondary">
                        {isOut ? 'Yah, out!' : `${player.lives} Lives`}
                      </Text>
                      <Text variant="bodyBold">{COPY.results.finalScore(player.score)}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : players.length > 0 ? (
            <View
              testID="question-locked-footer"
              className="mt-auto flex-row items-center justify-between rounded-option border border-pink-200 bg-cream px-4 py-3"
            >
              <View className="gap-0.5">
                <Text variant="bodyBold">
                  {isMeLocked
                    ? 'Locked in!'
                    : answeredCount > 0
                      ? 'Temanmu udah jawab!'
                      : 'Ayo jawab!'}
                </Text>
                <Text variant="caption" tone="secondary" testID="question-locked-count">
                  {answeredCount > 0
                    ? `${answeredCount} dari ${players.length} pemain udah jawab`
                    : 'Pilih jawaban tercepatmu'}
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                {players.map((player, idx) => {
                  const isLocked = lockedSet.has(player.id);
                  const initial = (player.displayName.trim()[0] ?? '?').toUpperCase();
                  return (
                    <View
                      key={player.id}
                      testID={`question-locked-avatar-${player.id}`}
                      className={`h-[36px] w-[36px] items-center justify-center rounded-full ${
                        AVATAR_BG[idx % AVATAR_BG.length]
                      } ${
                        isLocked
                          ? 'border-2 border-success'
                          : 'border-2 border-dashed border-dashed-border'
                      }`}
                    >
                      <Text variant="caption" className="font-bold text-plum-900">
                        {initial}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>

      <ConfirmDialog
        visible={isLeaveOpen}
        title={COPY.confirmations.leaveGame.title}
        body={COPY.confirmations.leaveGame.body(roundNo, myScore, 'pasangan')}
        safeLabel={COPY.confirmations.leaveGame.safe}
        destructiveLabel={COPY.confirmations.leaveGame.destructive}
        onSafe={closeLeaveDialog}
        onDestructive={() => confirmLeave(() => onLeaveGame?.())}
        testID="question-leave-dialog"
      />
    </ScreenContainer>
  );
}

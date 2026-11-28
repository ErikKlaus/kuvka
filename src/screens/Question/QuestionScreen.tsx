import { useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';

import type { AnswerBadge } from '@components/AnswerCard/AnswerCard';
import { AnswerCard } from '@components/AnswerCard/AnswerCard';
import { Banner } from '@components/Banner/Banner';
import { Chip } from '@components/Chip/Chip';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { Lives } from '@components/Lives/Lives';
import { ReadTimeBanner } from '@components/ReadTimeBanner/ReadTimeBanner';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { TimerBar } from '@components/TimerBar/TimerBar';
import { COPY } from '@copy/copy';
import type { GameMode } from '@game/gameMode';
import { useCountdown } from '@hooks/useCountdown';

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
  readonly roundNo: number;
  readonly totalRounds: number;
  readonly myScore?: number;
  readonly myLives?: number;
  readonly maxLives?: number;
  readonly currentPlayerId?: string;
  readonly players?: readonly QuestionPlayerSummary[];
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
const AVATAR_BG = ['bg-pink-200', 'bg-periwinkle-300', 'bg-butter-300', 'bg-mint-300'];

// Layar soal kuis sesuai desain M1 Speed Battle dan M2 Survival tanpa maskot.
export function QuestionScreen({
  mode = 'SPEED_BATTLE',
  modeLabel = 'Speed Battle',
  categoryLabel = null,
  roundNo,
  totalRounds,
  myScore = 0,
  myLives = 3,
  maxLives = 3,
  currentPlayerId = '',
  players = [],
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
  const [isLeaveOpen, setIsLeaveOpen] = useState(false);
  const readSeconds = useCountdown({
    deadlineMs: isStudyCase ? answersOpenMs : null,
    serverOffsetMs,
  });
  const isReading = isStudyCase && readSeconds > 0;
  const isSurvival = mode === 'SURVIVAL';

  const handleSelect = (choiceId: string) => {
    if (isReading || selectedId !== null || isTimeUp) return;
    setSelectedId(choiceId);
    onSelectChoice(choiceId);
  };

  const answeredCount = selectedId ? Math.min(players.length || 1, 1) : 0;
  const sortedSurvivors = [...players].sort((a, b) => b.lives - a.lives || b.score - a.score);

  return (
    <ScreenContainer variant="default" testID="question-screen">
      <View className="flex-1 gap-3.5 py-4">
        <View className="flex-row items-center justify-between">
          <Chip label={COPY.round.label(roundNo, totalRounds)} tone="default" />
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
          contentContainerClassName="flex-grow gap-4 pb-4 pt-1"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center gap-3 rounded-card border border-pink-200 bg-cream px-5 py-6">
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

            {context ? (
              <View className="w-full rounded-story bg-pink-100 p-3">
                <Text variant="studyCaseContext">{context}</Text>
              </View>
            ) : null}

            <Text variant={isStudyCase ? 'studyCaseQuestion' : 'question'} className="text-center">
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
                <Text variant="bodyBold">{selectedId ? 'Locked in!' : 'Ayo jawab!'}</Text>
                <Text variant="caption" tone="secondary">
                  {selectedId
                    ? `${answeredCount} dari ${players.length} pemain udah jawab`
                    : 'Pilih jawaban tercepatmu'}
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                {players.map((player, idx) => {
                  const isMe = player.id === currentPlayerId;
                  const isLocked = isMe && selectedId !== null;
                  const initial = (player.displayName.trim()[0] ?? '?').toUpperCase();
                  return (
                    <View
                      key={player.id}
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

          {onLeaveGame ? (
            <Pressable
              testID="question-exit-btn"
              accessibilityRole="button"
              accessibilityLabel="Keluar dari game"
              onPress={() => setIsLeaveOpen(true)}
              className="mt-1 self-center rounded-full px-4 py-2"
            >
              <Text variant="caption" tone="secondary" className="font-bold underline">
                Keluar dari game
              </Text>
            </Pressable>
          ) : null}
        </ScrollView>
      </View>

      <ConfirmDialog
        visible={isLeaveOpen}
        title={COPY.confirmations.leaveGame.title}
        body={COPY.confirmations.leaveGame.body(roundNo, myScore, 'pasangan')}
        safeLabel={COPY.confirmations.leaveGame.safe}
        destructiveLabel={COPY.confirmations.leaveGame.destructive}
        onSafe={() => setIsLeaveOpen(false)}
        onDestructive={() => {
          setIsLeaveOpen(false);
          onLeaveGame?.();
        }}
        testID="question-leave-dialog"
      />
    </ScreenContainer>
  );
}

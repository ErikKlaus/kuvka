import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { ModeVisuals } from '@constants/design/modeVisuals';
import { REALTIME_EVENTS } from '@game/realtimeEvents';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { QuestionScreen } from '@screens/Question/QuestionScreen';
import { closeRound } from '@services/gameEngineService';
import { getRoomState, leaveRoom } from '@services/roomService';
import { createSubmitAnswerService } from '@services/submitAnswerService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

const CATEGORY_LABELS: Record<string, string> = {
  'general-knowledge': 'General Knowledge',
  'guess-the-country': 'Guess the Country',
  relationship: 'Relationship',
  'partners-family': "Partner's Family",
  'daily-vibes': 'Daily Vibes',
  'date-travel': 'Date & Travel',
};

// Rute tipis Question: mengirim jawaban ke submit_answer dan menutup ronde via game-engine.
export default function QuestionRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const round = useRoomStore((s) => s.activeRound);
  const lastRoundResult = useRoomStore((s) => s.lastRoundResult);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const userId = useSessionStore((s) => s.session?.userId ?? '');
  const answerService = useMemo(() => createSubmitAnswerService(getSupabaseClient()), []);

  const handleCloseRound = useCallback(
    (roomId: string, roundNo: number) => {
      void closeRound(getSupabaseClient(), roomId, roundNo)
        .then((res) => {
          if (res?.roundClosed) {
            applyEvent(REALTIME_EVENTS.roundClosed, res.roundClosed);
          }
          if (res?.gameFinished) {
            applyEvent(REALTIME_EVENTS.gameFinished, res.gameFinished);
          }
        })
        .catch(() => {
          // Abaikan bila ronde sudah ditutup lebih dulu oleh pemain lain.
        });
    },
    [applyEvent],
  );

  const fetchSnapshot = useCallback(
    (roomId: string) => getRoomState(getSupabaseClient(), roomId),
    [],
  );

  useRoomChannel({
    client: getSupabaseClient() as never,
    roomId: room?.roomId ?? null,
    fetchSnapshot,
    deadlineMs: round?.deadline_ms ?? null,
  });

  useEffect(() => {
    if (!room || !lastRoundResult) return;
    router.replace(resolveRoutePath('RoundResult', { code: code ?? room.code }) as never);
  }, [room, lastRoundResult, code, router]);

  if (!room || !round) {
    return <LoadingScreen />;
  }

  const me = room.players.find((p) => p.userId === userId);
  const categoryLabel = room.settings.category
    ? (CATEGORY_LABELS[room.settings.category] ?? room.settings.category)
    : 'Mixed';

  return (
    <QuestionScreen
      mode={room.settings.mode}
      modeLabel={ModeVisuals[room.settings.mode].shortLabel}
      categoryLabel={categoryLabel}
      roundNo={round.round_no}
      totalRounds={room.settings.rounds}
      myScore={me?.score ?? 0}
      myLives={me?.lives ?? room.settings.lives}
      maxLives={room.settings.lives}
      currentPlayerId={me?.id ?? ''}
      players={room.players}
      context={round.context}
      text={round.text}
      choices={round.choices}
      answersOpenMs={round.answers_open_ms}
      deadlineMs={round.deadline_ms}
      durationMs={Math.max(1000, round.deadline_ms - round.answers_open_ms)}
      onSelectChoice={(choiceId) => {
        void answerService
          .submitAnswer({
            roomId: room.roomId,
            roundNo: round.round_no,
            choiceId,
          })
          .then((res) => {
            if (res.allAnswered) {
              handleCloseRound(room.roomId, round.round_no);
            }
          });
      }}
      onExpire={() => {
        handleCloseRound(room.roomId, round.round_no);
      }}
      onLeaveGame={() => {
        void leaveRoom(getSupabaseClient(), room.roomId).finally(() => {
          clearRoom();
          router.replace(ROUTE_PATHS.Home as never);
        });
      }}
    />
  );
}

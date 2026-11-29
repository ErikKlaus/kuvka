import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { ModeVisuals } from '@constants/design/modeVisuals';
import {
  formatOptionalSubjectText,
  formatSubjectText,
  resolveRoundSubject,
} from '@game/partnerText';
import { REALTIME_EVENTS } from '@game/realtimeEvents';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { QuestionScreen } from '@screens/Question/QuestionScreen';
import { closeRound } from '@services/gameEngineService';
import type { RoomPlayerSnapshot } from '@services/roomService';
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

// Mencari nama pasangan pemain aktif di room 2 atau 4 pemain.
function findPartnerName(
  players: readonly RoomPlayerSnapshot[],
  me: RoomPlayerSnapshot | undefined,
): string {
  if (!me) return 'Pasangan';
  if (players.length === 2) {
    return players.find((p) => p.id !== me.id)?.displayName ?? 'Pasangan';
  }
  const sameTeam = players.find((p) => p.id !== me.id && p.team !== null && p.team === me.team);
  return sameTeam?.displayName ?? players.find((p) => p.id !== me.id)?.displayName ?? 'Pasangan';
}

// Rute tipis Question: mengirim jawaban ke submit_answer dan menutup ronde via game-engine.
export default function QuestionRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const round = useRoomStore((s) => s.activeRound);
  const lockedPlayerIds = useRoomStore((s) => s.lockedPlayerIds);
  const lastRoundResult = useRoomStore((s) => s.lastRoundResult);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const markPlayerLocked = useRoomStore((s) => s.markPlayerLocked);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const userId = useSessionStore((s) => s.session?.userId ?? '');
  const answerService = useMemo(() => createSubmitAnswerService(getSupabaseClient()), []);
  const [h2hState, setH2hState] = useState<{
    readonly roundNo: number;
    readonly step: 1 | 2;
    readonly guessChoiceId: string | null;
  }>({ roundNo: 0, step: 1, guessChoiceId: null });
  const [kypLockedRound, setKypLockedRound] = useState<number>(0);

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

  const { notifyPlayerLocked } = useRoomChannel({
    client: getSupabaseClient() as never,
    roomId: room?.roomId ?? null,
    fetchSnapshot,
    deadlineMs: round?.deadline_ms ?? null,
  });

  useEffect(() => {
    if (!round) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (const [botId, delayMs] of Object.entries(round.bot_lock_ms ?? {})) {
      const waitMs = Math.max(0, round.answers_open_ms - Date.now() + delayMs);
      timers.push(
        setTimeout(() => {
          markPlayerLocked(round.round_no, botId);
        }, waitMs),
      );
    }
    return () => {
      for (const t of timers) clearTimeout(t);
    };
  }, [round, markPlayerLocked]);

  useEffect(() => {
    if (!room || !lastRoundResult) return;
    router.replace(resolveRoutePath('RoundResult', { code: code ?? room.code }) as never);
  }, [room, lastRoundResult, code, router]);

  if (!room || !round) {
    return <LoadingScreen />;
  }

  const me = room.players.find((p) => p.userId === userId);
  const mode = room.settings.mode;
  const categoryLabel = room.settings.category
    ? (CATEGORY_LABELS[room.settings.category] ?? room.settings.category)
    : 'Mixed';
  const roundSubject = resolveRoundSubject(room.players, round.round_no, me?.id ?? '');
  const partnerName = findPartnerName(room.players, me);

  let displayText = round.text;
  let displayContext = round.context;
  let partnerQuestionText: string | undefined;

  const h2hStep: 1 | 2 = h2hState.roundNo === round.round_no ? h2hState.step : 1;
  const h2hGuessSelected = h2hState.roundNo === round.round_no ? h2hState.guessChoiceId : null;
  const isDualLocked = mode === 'KNOW_YOUR_PARTNER' && kypLockedRound === round.round_no;

  if (mode === 'KNOW_YOUR_PARTNER') {
    displayText = formatSubjectText(round.text, 'kamu');
    partnerQuestionText = formatSubjectText(round.text, partnerName);
    displayContext = formatOptionalSubjectText(round.context, 'kamu');
  } else if (mode === 'HEART_TO_HEART') {
    const subjectReplacement = h2hStep === 1 ? 'kamu' : (roundSubject?.partnerName ?? partnerName);
    displayText = formatSubjectText(round.text, subjectReplacement);
    displayContext = formatOptionalSubjectText(round.context, subjectReplacement);
  }

  const isStudyCase = Boolean(round.context) || round.answers_open_ms > round.server_now_ms;

  return (
    <QuestionScreen
      key={round.round_no}
      mode={mode}
      modeLabel={ModeVisuals[mode].shortLabel}
      categoryLabel={categoryLabel}
      partnerName={partnerName}
      partnerQuestionText={partnerQuestionText}
      isDualLocked={isDualLocked}
      heartToHeartStep={mode === 'HEART_TO_HEART' ? h2hStep : undefined}
      heartToHeartSelectedId={mode === 'HEART_TO_HEART' ? h2hGuessSelected : null}
      roundNo={round.round_no}
      totalRounds={room.settings.rounds}
      myScore={me?.score ?? 0}
      myLives={me?.lives ?? room.settings.lives}
      maxLives={room.settings.lives}
      currentPlayerId={me?.id ?? ''}
      players={room.players}
      lockedPlayerIds={lockedPlayerIds}
      context={displayContext}
      text={displayText}
      choices={round.choices}
      isStudyCase={isStudyCase}
      answersOpenMs={round.answers_open_ms}
      deadlineMs={round.deadline_ms}
      durationMs={
        round.deadline_ms !== null
          ? Math.max(1000, round.deadline_ms - round.answers_open_ms)
          : null
      }
      onSubmitDualAnswers={(myChoiceId, guessChoiceId) => {
        setKypLockedRound(round.round_no);
        if (me) {
          markPlayerLocked(round.round_no, me.id);
          notifyPlayerLocked(round.round_no, me.id);
        }
        void (async () => {
          await answerService.submitAnswer({
            roomId: room.roomId,
            roundNo: round.round_no,
            choiceId: myChoiceId,
            kind: 'ANSWER',
          });
          const res = await answerService.submitAnswer({
            roomId: room.roomId,
            roundNo: round.round_no,
            choiceId: guessChoiceId,
            kind: 'GUESS',
          });
          if (res.allAnswered) {
            handleCloseRound(room.roomId, round.round_no);
          }
        })();
      }}
      onSelectChoice={(choiceId) => {
        if (mode === 'HEART_TO_HEART') {
          if (h2hStep === 1) {
            setH2hState({ roundNo: round.round_no, step: 2, guessChoiceId: null });
            void answerService.submitAnswer({
              roomId: room.roomId,
              roundNo: round.round_no,
              choiceId,
              kind: 'ANSWER',
            });
            return;
          }
          setH2hState({ roundNo: round.round_no, step: 2, guessChoiceId: choiceId });
          if (me) {
            markPlayerLocked(round.round_no, me.id);
            notifyPlayerLocked(round.round_no, me.id);
          }
          void answerService
            .submitAnswer({
              roomId: room.roomId,
              roundNo: round.round_no,
              choiceId,
              kind: 'GUESS',
            })
            .then((res) => {
              if (res.allAnswered) {
                handleCloseRound(room.roomId, round.round_no);
              }
            });
          return;
        }

        if (me) {
          markPlayerLocked(round.round_no, me.id);
          notifyPlayerLocked(round.round_no, me.id);
        }
        void answerService
          .submitAnswer({
            roomId: room.roomId,
            roundNo: round.round_no,
            choiceId,
            kind: 'ANSWER',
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

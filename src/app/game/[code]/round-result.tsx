import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect } from 'react';

import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { COPY } from '@copy/copy';
import type { GameMode } from '@game/gameMode';
import { REALTIME_EVENTS } from '@game/realtimeEvents';
import { useLeaveGuard } from '@hooks/useLeaveGuard';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { PartnerRoundResultView } from '@screens/Partner/PartnerRoundResultView';
import type { PartnerResultMode } from '@screens/Partner/PartnerRoundResultView';
import { RoundResultScreen } from '@screens/RoundResult/RoundResultScreen';
import { advanceRound } from '@services/gameEngineService';
import { getRoomState, leaveRoom } from '@services/roomService';
import type { RoomPlayerSnapshot } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

const UNANSWERED_LABEL = 'Belum dijawab';

// Memeriksa apakah mode aktif termasuk mode perbandingan pasangan.
function isPartnerResultMode(mode: GameMode | undefined): mode is PartnerResultMode {
  return mode === 'KNOW_YOUR_PARTNER' || mode === 'HEART_TO_HEART' || mode === 'THIS_OR_THAT';
}

// Menemukan pasangan pemain saat ini: pemain lain pada room 2 orang, atau rekan satu tim pada room 4 orang.
function findPartner(
  players: readonly RoomPlayerSnapshot[],
  me: RoomPlayerSnapshot | undefined,
): RoomPlayerSnapshot | undefined {
  if (!me) return undefined;
  if (players.length === 2) {
    return players.find((p) => p.id !== me.id);
  }
  if (me.team) {
    return players.find((p) => p.id !== me.id && p.team === me.team);
  }
  return players.find((p) => p.id !== me.id);
}

// Mengubah choice ID menjadi label teks dari pilihan ronde aktif dengan fallback Belum dijawab.
function resolveChoiceLabel(
  choices: readonly { readonly id: string; readonly text: string }[] | undefined,
  choiceId: string | null | undefined,
): string {
  if (!choiceId || !choices) return UNANSWERED_LABEL;
  return choices.find((c) => c.id === choiceId)?.text ?? UNANSWERED_LABEL;
}

// Rute tipis RoundResult: menampilkan hasil ronde dan lanjut ke ronde berikutnya via game-engine.
export default function RoundResultRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const activeRound = useRoomStore((s) => s.activeRound);
  const lastResult = useRoomStore((s) => s.lastRoundResult);
  const finalResult = useRoomStore((s) => s.finalResult);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const userId = useSessionStore((s) => s.session?.userId ?? '');
  const { isDialogOpen, closeDialog, confirmLeave } = useLeaveGuard(true);

  const fetchSnapshot = useCallback(
    (roomId: string) => getRoomState(getSupabaseClient(), roomId),
    [],
  );

  useRoomChannel({
    client: getSupabaseClient() as never,
    roomId: room?.roomId ?? null,
    fetchSnapshot,
  });

  useEffect(() => {
    if (!room) return;
    if (finalResult || room.status === 'FINISHED') {
      router.replace(resolveRoutePath('FinalResult', { code: code ?? room.code }) as never);
    } else if (room.status === 'QUESTION' && activeRound) {
      router.replace(resolveRoutePath('Question', { code: code ?? room.code }) as never);
    }
  }, [room, finalResult, activeRound, code, router]);

  const players = room?.players ?? [];
  const me = players.find((p) => p.userId === userId);
  const partner = findPartner(players, me);
  const mode = room?.settings.mode;
  const partnerMode = isPartnerResultMode(mode) ? mode : null;
  const myDelta = me ? (lastResult?.round_scores[me.id] ?? 0) : 0;
  const correctChoice = activeRound?.choices.find((c) => c.id === lastResult?.correct_choice_id);

  const myRecap = me ? lastResult?.partner_recap?.[me.id] : undefined;
  const partnerRecap = partner ? lastResult?.partner_recap?.[partner.id] : undefined;

  const myAnswerId = myRecap?.answer_choice_id ?? null;
  const myGuessId = myRecap?.guess_choice_id ?? null;
  const partnerAnswerId = partnerRecap?.answer_choice_id ?? null;
  const partnerGuessId = partnerRecap?.guess_choice_id ?? null;

  const myAnswerLabel = resolveChoiceLabel(activeRound?.choices, myAnswerId);
  const myGuessLabel = resolveChoiceLabel(activeRound?.choices, myGuessId);
  const partnerAnswerLabel = resolveChoiceLabel(activeRound?.choices, partnerAnswerId);
  const partnerGuessLabel = resolveChoiceLabel(activeRound?.choices, partnerGuessId);

  const thisOrThatMatched =
    Boolean(me && lastResult?.matches[me.id]) ||
    Boolean(myAnswerId !== null && partnerAnswerId !== null && myAnswerId === partnerAnswerId);

  const partnerGuessMatched =
    myAnswerId !== null && partnerGuessId !== null
      ? myAnswerId === partnerGuessId
      : partner && lastResult?.matches[partner.id] !== undefined
        ? Boolean(lastResult.matches[partner.id])
        : Boolean(me && lastResult?.matches[me.id]);

  const myGuessMatched =
    partnerAnswerId !== null && myGuessId !== null
      ? partnerAnswerId === myGuessId
      : Boolean(me && lastResult?.matches[me.id]);

  const syncPairs = lastResult?.perfect_sync_pairs ?? [];
  const hasServerPerfectSync = Boolean(
    me &&
    ((me.team !== null && syncPairs.includes(me.team)) ||
      (players.length === 2 && syncPairs.length > 0)),
  );

  const isDualMatched =
    myAnswerId !== null &&
    partnerGuessId !== null &&
    partnerAnswerId !== null &&
    myGuessId !== null &&
    partnerGuessMatched &&
    myGuessMatched;

  const isPerfectSync =
    partnerMode !== null &&
    partnerMode !== 'THIS_OR_THAT' &&
    (hasServerPerfectSync || isDualMatched);

  const anyPartnerMatch =
    partnerMode === 'THIS_OR_THAT' ? thisOrThatMatched : partnerGuessMatched || myGuessMatched;

  const partnerHeaderTitle = partnerMode
    ? isPerfectSync
      ? 'Perfect Sync!'
      : anyPartnerMatch
        ? "It's a Match!"
        : 'Belum match'
    : undefined;

  const isStudyCase =
    Boolean(activeRound?.context) ||
    (activeRound?.choices.some((c) => c.text.length > 24) ?? false);

  const partnerResultNode =
    partnerMode && me && partner ? (
      partnerMode === 'THIS_OR_THAT' ? (
        <PartnerRoundResultView
          mode="THIS_OR_THAT"
          matched={thisOrThatMatched}
          myAnswer={myAnswerLabel}
          partnerName={partner.displayName}
          partnerAnswer={partnerAnswerLabel}
          partnerGuess={partnerAnswerLabel}
          isStudyCase={isStudyCase}
          hideHeadline
        />
      ) : (
        <PartnerRoundResultView
          mode={partnerMode}
          matched={anyPartnerMatch}
          perfectSync={isPerfectSync}
          myAnswer={myAnswerLabel}
          partnerName={partner.displayName}
          partnerGuess={partnerGuessLabel}
          partnerAnswer={partnerAnswerLabel}
          myGuess={myGuessLabel}
          partnerGuessMatched={partnerGuessMatched}
          myGuessMatched={myGuessMatched}
          isStudyCase={isStudyCase}
          hideHeadline
        />
      )
    ) : null;

  const standings = players
    .map((p) => {
      const authoritative = lastResult?.standings.find((s) => s.player_id === p.id)?.score;
      return {
        id: p.id,
        name: p.displayName,
        delta: lastResult?.round_scores[p.id] ?? 0,
        total: authoritative ?? p.score,
      };
    })
    .sort((a, b) => b.total - a.total);

  return (
    <>
      <RoundResultScreen
        isCorrect={partnerMode ? isPerfectSync || anyPartnerMatch : myDelta > 0}
        pointsGained={myDelta}
        correctAnswerText={partnerMode ? '' : (correctChoice?.text ?? '')}
        headerTitle={partnerHeaderTitle}
        partnerResultNode={partnerResultNode}
        standings={standings}
        onNext={() => {
          if (!room || !lastResult) return;
          void advanceRound(getSupabaseClient(), room.roomId, lastResult.round_no)
            .then((res) => {
              if (res?.round) {
                applyEvent(REALTIME_EVENTS.roundStarted, res.round);
              }
            })
            .catch(() => {
              // Abaikan bila ronde berikutnya sudah dibuka lebih dulu.
            });
        }}
      />
      <ConfirmDialog
        visible={isDialogOpen}
        title={COPY.confirmations.leaveGame.title}
        body={COPY.confirmations.leaveGame.body(
          lastResult?.round_no ?? room?.roundNo ?? 1,
          me?.score ?? 0,
          partner?.displayName ?? 'pasanganmu',
        )}
        safeLabel={COPY.confirmations.leaveGame.safe}
        destructiveLabel={COPY.confirmations.leaveGame.destructive}
        onSafe={closeDialog}
        onDestructive={() => {
          confirmLeave(() => {
            const leavePromise = room
              ? leaveRoom(getSupabaseClient(), room.roomId)
              : Promise.resolve();
            void leavePromise.finally(() => {
              clearRoom();
              router.replace(ROUTE_PATHS.Home as never);
            });
          });
        }}
        testID="round-result-leave-dialog"
      />
    </>
  );
}

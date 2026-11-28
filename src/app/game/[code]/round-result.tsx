import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect } from 'react';

import { resolveRoutePath } from '@constants/app/routes';
import { REALTIME_EVENTS } from '@game/realtimeEvents';
import { useRoomChannel } from '@hooks/useRoomChannel';
import { RoundResultScreen } from '@screens/RoundResult/RoundResultScreen';
import { advanceRound } from '@services/gameEngineService';
import { getRoomState } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';
import { useSessionStore } from '@stores/useSessionStore';

// Rute tipis RoundResult: menampilkan hasil ronde dan lanjut ke ronde berikutnya via game-engine.
export default function RoundResultRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const activeRound = useRoomStore((s) => s.activeRound);
  const lastResult = useRoomStore((s) => s.lastRoundResult);
  const finalResult = useRoomStore((s) => s.finalResult);
  const applyEvent = useRoomStore((s) => s.applyEvent);
  const userId = useSessionStore((s) => s.session?.userId ?? '');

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

  const me = room?.players.find((p) => p.userId === userId);
  const myDelta = me ? (lastResult?.round_scores[me.id] ?? 0) : 0;
  const correctChoice = activeRound?.choices.find((c) => c.id === lastResult?.correct_choice_id);

  const standings = (room?.players ?? [])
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
    <RoundResultScreen
      isCorrect={myDelta > 0}
      pointsGained={myDelta}
      correctAnswerText={correctChoice?.text ?? ''}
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
  );
}

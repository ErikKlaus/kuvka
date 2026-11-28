import { useLocalSearchParams, useRouter } from 'expo-router';

import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { LoadingScreen } from '@screens/Loading/LoadingScreen';
import { QuestionScreen } from '@screens/Question/QuestionScreen';
import { useRoomStore } from '@stores/useRoomStore';

// Rute tipis Question: merender soal aktif dari useRoomStore.
export default function QuestionRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const round = useRoomStore((s) => s.activeRound);

  if (!room || !round) {
    return <LoadingScreen />;
  }

  return (
    <QuestionScreen
      roundNo={round.round_no}
      totalRounds={room.settings.rounds}
      context={round.context}
      text={round.text}
      choices={round.choices}
      answersOpenMs={round.answers_open_ms}
      deadlineMs={round.deadline_ms}
      durationMs={Math.max(1000, round.deadline_ms - round.answers_open_ms)}
      onSelectChoice={() =>
        router.replace(resolveRoutePath('RoundResult', { code: code ?? room.code }) as never)
      }
      onLeaveGame={() => router.replace(ROUTE_PATHS.Home as never)}
    />
  );
}

import { useLocalSearchParams, useRouter } from 'expo-router';

import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import { COPY } from '@copy/copy';
import { useLeaveGuard } from '@hooks/useLeaveGuard';
import { CountdownScreen } from '@screens/Countdown/CountdownScreen';
import { leaveRoom } from '@services/roomService';
import { getSupabaseClient } from '@services/supabaseClient';
import { useRoomStore } from '@stores/useRoomStore';

// Rute tipis Countdown: hitung mundur lalu masuk otomatis ke layar Question.
export default function CountdownRoute() {
  const router = useRouter();
  const { code } = useLocalSearchParams<{ code: string }>();
  const room = useRoomStore((s) => s.room);
  const clearRoom = useRoomStore((s) => s.clearRoom);
  const { isDialogOpen, closeDialog, confirmLeave } = useLeaveGuard(true);

  return (
    <>
      <CountdownScreen
        onComplete={() =>
          router.replace(resolveRoutePath('Question', { code: code ?? '' }) as never)
        }
      />
      <ConfirmDialog
        visible={isDialogOpen}
        title={COPY.confirmations.leaveGame.title}
        body="Game bentar lagi mulai. Kalau kamu keluar sekarang, pemain lain lanjut tanpa kamu."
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
        testID="countdown-leave-dialog"
      />
    </>
  );
}

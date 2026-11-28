import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ROUTE_PATHS } from '@constants/app/routes';
import { COPY } from '@copy/copy';

// Rute tipis LeaveGame: dialog konfirmasi keluar dari pertandingan aktif.
export default function LeaveGameRoute() {
  const router = useRouter();
  return (
    <ScreenContainer variant="default">
      <View className="flex-1">
        <ConfirmDialog
          visible
          title={COPY.confirmations.leaveGame.title}
          body={COPY.confirmations.leaveGame.backButtonNote}
          safeLabel={COPY.confirmations.leaveGame.safe}
          destructiveLabel={COPY.confirmations.leaveGame.destructive}
          onSafe={() => router.back()}
          onDestructive={() => router.replace(ROUTE_PATHS.Home as never)}
        />
      </View>
    </ScreenContainer>
  );
}

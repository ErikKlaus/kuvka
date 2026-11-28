import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { OfflineScreen } from '@screens/Offline/OfflineScreen';

// Rute tipis Offline saat koneksi terputus.
export default function OfflineRoute() {
  const router = useRouter();
  return <OfflineScreen onRetry={() => router.replace(ROUTE_PATHS.Home)} />;
}

import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { ServerErrorScreen } from '@screens/ServerError/ServerErrorScreen';

// Rute tipis ServerError saat terjadi galat tak terduga di server.
export default function ServerErrorRoute() {
  const router = useRouter();
  return (
    <ServerErrorScreen
      onRetry={() => router.back()}
      onBackHome={() => router.replace(ROUTE_PATHS.Home)}
    />
  );
}

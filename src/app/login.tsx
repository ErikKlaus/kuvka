import { useRouter } from 'expo-router';

import { ROUTE_PATHS } from '@constants/app/routes';
import { LoginScreen } from '@screens/Login/LoginScreen';

// Rute tipis Login: memanggil LoginScreen dengan alur Google OAuth.
export default function LoginRoute() {
  const router = useRouter();
  return (
    <LoginScreen
      onSignInWithGoogle={async () => {
        router.replace(ROUTE_PATHS.Home as never);
      }}
    />
  );
}

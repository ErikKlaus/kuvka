import { Stack } from 'expo-router';

// Akar navigasi sementara: satu tumpukan layar tanpa header sampai tahap 2 selesai
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}

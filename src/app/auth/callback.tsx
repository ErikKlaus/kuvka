import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';

import { LoadingScreen } from '@screens/Loading/LoadingScreen';

WebBrowser.maybeCompleteAuthSession();

// Rute callback OAuth: menutup jendela popup web dan mengirim URL hasil kembali ke tab utama.
export default function AuthCallbackRoute() {
  useEffect(() => {
    WebBrowser.maybeCompleteAuthSession();
  }, []);

  return <LoadingScreen />;
}

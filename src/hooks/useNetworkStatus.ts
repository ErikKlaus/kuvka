import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

// Hook pemantau status jaringan daring atau luring melalui NetInfo.
export function useNetworkStatus(): boolean {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isConnected ?? true;
      const reachable = state.isInternetReachable ?? true;
      setIsOnline(connected && reachable);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return isOnline;
}

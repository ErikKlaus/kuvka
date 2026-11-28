import { useEffect } from 'react';
import { AppState } from 'react-native';

import { HEARTBEAT_INTERVAL_MS } from '@game/limits';

export interface UseHeartbeatOptions {
  readonly roomId: string | null;
  readonly onBeat: (roomId: string) => Promise<void>;
}

// Kirim heartbeat setiap 10 detik saat aplikasi aktif dan hentikan di latar belakang.
export function useHeartbeat({ roomId, onBeat }: UseHeartbeatOptions): void {
  useEffect(() => {
    if (!roomId) return;
    let isForeground = AppState.currentState !== 'background';

    const timer = setInterval(() => {
      if (isForeground) {
        void onBeat(roomId).catch(() => {});
      }
    }, HEARTBEAT_INTERVAL_MS);

    const sub = AppState.addEventListener('change', (nextState) => {
      isForeground = nextState === 'active';
    });

    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, [roomId, onBeat]);
}

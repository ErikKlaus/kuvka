import { useEffect } from 'react';

import type { TeamId } from '@game/gameMode';
import { teamChannel } from '@game/realtimeEvents';
import type { RealtimeClientLike } from '@services/realtimeService';

export interface UsePairChannelOptions {
  readonly roomId: string | null;
  readonly team: TeamId | null;
  readonly client: RealtimeClientLike;
  readonly onDetail: (payload: unknown) => void;
}

// Langganan channel pasangan room:{id}:team:{team} untuk rincian privat Heart to Heart dan bersih saat lepas.
export function usePairChannel({ roomId, team, client, onDetail }: UsePairChannelOptions): void {
  useEffect(() => {
    if (!roomId || !team) return;
    const channel = client.channel(teamChannel(roomId, team));
    channel.on('broadcast', { event: 'pair.detail' }, ({ payload }) => {
      onDetail(payload);
    });
    channel.subscribe();

    return () => {
      void channel.unsubscribe();
    };
  }, [roomId, team, client, onDetail]);
}

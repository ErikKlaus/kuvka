import { ROUTE_PATHS, resolveRoutePath } from '@constants/app/routes';
import type { RoomSnapshot } from '@services/roomService';

// Pilih ulang rute aktif yang tepat setelah menyambung ulang dan menerima snapshot room. O(1)
export function resolveReconnectRoute(room: Pick<RoomSnapshot, 'code' | 'status'> | null): string {
  if (!room) return ROUTE_PATHS.Home;
  const params = { code: room.code };
  switch (room.status) {
    case 'LOBBY':
      return resolveRoutePath('Lobby', params);
    case 'COUNTDOWN':
      return resolveRoutePath('Countdown', params);
    case 'QUESTION':
      return resolveRoutePath('Question', params);
    case 'REVEAL':
      return resolveRoutePath('RoundResult', params);
    case 'FINISHED':
      return resolveRoutePath('FinalResult', params);
    default:
      return ROUTE_PATHS.Home;
  }
}

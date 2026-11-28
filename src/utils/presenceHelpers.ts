import {
  DISCONNECT_END_MS,
  MIN_CONNECTED_HUMANS,
  MIN_CONNECTED_HUMANS_WITH_BOT,
} from '@game/roomStatus';
import type { RoomPlayerSnapshot, RoomSnapshot } from '@services/roomService';

const AWAY_THRESHOLD_MS = 25_000;

// Periksa apakah pemain manusia dianggap away (last_seen_at lebih lama dari 25 detik). O(1)
export function isPlayerAway(
  player: Pick<RoomPlayerSnapshot, 'isBot' | 'lastSeenAtMs'>,
  nowMs: number,
): boolean {
  if (player.isBot) return false;
  return nowMs - player.lastSeenAtMs > AWAY_THRESHOLD_MS;
}

// Periksa apakah pengguna saat ini sudah dikeluarkan (di-kick) dari room aktif. O(n)
export function wasKickedFromRoom(room: RoomSnapshot | null, currentUserId: string): boolean {
  if (!room || !currentUserId) return false;
  return !room.players.some((p) => p.userId === currentUserId);
}

// Periksa apakah pertandingan harus berakhir karena manusia terhubung kurang dari batas selama 30 detik. O(n)
export function shouldEndForDisconnect(
  players: readonly Pick<RoomPlayerSnapshot, 'isBot' | 'lastSeenAtMs'>[],
  nowMs: number,
  belowMinSinceMs: number | null,
): boolean {
  const hasBots = players.some((p) => p.isBot);
  const minHumans = hasBots ? MIN_CONNECTED_HUMANS_WITH_BOT : MIN_CONNECTED_HUMANS;
  const connectedHumans = players.filter((p) => !p.isBot && !isPlayerAway(p, nowMs)).length;
  if (connectedHumans >= minHumans) return false;
  if (belowMinSinceMs === null) return false;
  return nowMs - belowMinSinceMs >= DISCONNECT_END_MS;
}

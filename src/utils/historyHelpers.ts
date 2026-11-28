import type { RoomPlayerSnapshot } from '@services/roomService';

// Saring daftar peserta agar bot tidak pernah masuk ke riwayat dan statistik pemain. O(n)
export function filterHumanPlayers<T extends Pick<RoomPlayerSnapshot, 'isBot'>>(
  players: readonly T[],
): readonly T[] {
  return players.filter((p) => !p.isBot);
}

// Hitung statistik menang manusia saja dengan mengecualikan seluruh bot. O(n)
export function countHumanMatches(
  matches: readonly { readonly players: readonly Pick<RoomPlayerSnapshot, 'isBot' | 'userId'>[] }[],
  userId: string,
): number {
  return matches.filter((m) => filterHumanPlayers(m.players).some((p) => p.userId === userId))
    .length;
}

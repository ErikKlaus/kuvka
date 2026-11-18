import type { TeamId } from './gameMode.ts';

// Jumlah peserta wajib Tag Team.
export const TAG_TEAM_PLAYERS = 4;

// Jumlah anggota per tim.
export const TAG_TEAM_MEMBERS_PER_TEAM = 2;

// Kunci copy label untuk anggota yang menunggu giliran.
export const TAG_TEAM_WAIT_COPY_KEY = 'TURN_PARTNER';

// Indeks anggota yang menjawab pada ronde tertentu (mulai 1), bergantian tiap ronde.
export function responderIndex(roundNo: number): number {
  return (roundNo - 1) % TAG_TEAM_MEMBERS_PER_TEAM;
}

// Memilih satu penjawab tiap tim dari anggota terurut, tim tanpa anggota di giliran itu dilewati. O(1)
export function pickResponders(
  teams: Readonly<Record<TeamId, readonly string[]>>,
  roundNo: number,
): readonly string[] {
  const index = responderIndex(roundNo);
  const responders = [teams.A[index], teams.B[index]];
  return responders.filter((id): id is string => id !== undefined);
}

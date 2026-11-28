import type { GameMode, TeamId } from '@game/gameMode';
import type { RoomSettings } from '@game/roomSettings';
import type { RoomStatus } from '@game/roomStatus';
import { toAppError } from './appError';

export interface RoomPlayerSnapshot {
  readonly id: string;
  readonly userId: string | null;
  readonly displayName: string;
  readonly avatarColor: string;
  readonly isBot: boolean;
  readonly team: TeamId | null;
  readonly score: number;
  readonly lives: number;
  readonly isReady: boolean;
  readonly lastSeenAtMs: number;
}

export interface RoomSnapshot {
  readonly roomId: string;
  readonly code: string;
  readonly hostId: string;
  readonly status: RoomStatus;
  readonly roundNo: number;
  readonly settings: RoomSettings;
  readonly players: readonly RoomPlayerSnapshot[];
  readonly availableQuestions: number;
}

export interface RpcClientLike {
  readonly rpc: (
    fn: string,
    params?: Record<string, unknown>,
  ) => PromiseLike<{ data: unknown; error: unknown }>;
}

// Panggil RPC Supabase dan petakan galat ke AppError secara seragam.
async function callRpc<T>(
  client: RpcClientLike,
  fn: string,
  params?: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await client.rpc(fn, params);
  if (error) {
    throw toAppError(error);
  }
  return data as T;
}

// Buat room baru lewat RPC create_room dan kembalikan snapshot room.
export function createRoom(client: RpcClientLike, mode?: GameMode): Promise<RoomSnapshot> {
  return callRpc<RoomSnapshot>(client, 'create_room', mode ? { p_mode: mode } : {});
}

// Gabung ke room lewat kode 6 karakter melalui RPC join_room.
export function joinRoom(client: RpcClientLike, code: string): Promise<RoomSnapshot> {
  return callRpc<RoomSnapshot>(client, 'join_room', { p_code: code.trim().toUpperCase() });
}

// Keluar dari room melalui RPC leave_room.
export function leaveRoom(client: RpcClientLike, roomId: string): Promise<void> {
  return callRpc<void>(client, 'leave_room', { p_room_id: roomId });
}

// Keluarkan pemain dari lobi oleh host melalui RPC kick_player.
export function kickPlayer(client: RpcClientLike, roomId: string, playerId: string): Promise<void> {
  return callRpc<void>(client, 'kick_player', { p_room_id: roomId, p_player_id: playerId });
}

// Pilih tim A atau B di lobi melalui RPC select_team.
export function selectTeam(client: RpcClientLike, roomId: string, team: TeamId): Promise<void> {
  return callRpc<void>(client, 'select_team', { p_room_id: roomId, p_team: team });
}

// Ubah status Ready pemain di lobi melalui RPC set_ready.
export function setReady(client: RpcClientLike, roomId: string, isReady: boolean): Promise<void> {
  return callRpc<void>(client, 'set_ready', { p_room_id: roomId, p_is_ready: isReady });
}

// Tambah satu bot ke room oleh host melalui RPC add_bot.
export function addBot(client: RpcClientLike, roomId: string): Promise<void> {
  return callRpc<void>(client, 'add_bot', { p_room_id: roomId });
}

// Hapus bot dari room oleh host melalui RPC remove_bot.
export function removeBot(client: RpcClientLike, roomId: string, playerId: string): Promise<void> {
  return callRpc<void>(client, 'remove_bot', { p_room_id: roomId, p_player_id: playerId });
}

// Perbarui tanda aktif pemain (last_seen_at) lewat RPC heartbeat.
export function sendHeartbeat(client: RpcClientLike, roomId: string): Promise<void> {
  return callRpc<void>(client, 'heartbeat', { p_room_id: roomId });
}

// Ambil snapshot lengkap room dari server lewat RPC get_room_state.
export function getRoomState(client: RpcClientLike, roomId: string): Promise<RoomSnapshot> {
  return callRpc<RoomSnapshot>(client, 'get_room_state', { p_room_id: roomId });
}

// Kembalikan room FINISHED ke LOBBY dengan skor nol lewat RPC reset_room.
export function resetRoom(client: RpcClientLike, roomId: string): Promise<RoomSnapshot> {
  return callRpc<RoomSnapshot>(client, 'reset_room', { p_room_id: roomId });
}

// Lanjutkan room FINISHED ke mode berikutnya di playlist lewat RPC advance_next_mode.
export function advanceNextMode(client: RpcClientLike, roomId: string): Promise<RoomSnapshot> {
  return callRpc<RoomSnapshot>(client, 'advance_next_mode', { p_room_id: roomId });
}

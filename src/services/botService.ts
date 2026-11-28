import { addBot as rpcAddBot, getRoomState, removeBot as rpcRemoveBot } from './roomService';
import type { RoomSnapshot, RpcClientLike } from './roomService';

// Tambahkan satu bot oleh Host lalu kembalikan snapshot room terbaru.
export async function addBotAndRefresh(
  client: RpcClientLike,
  roomId: string,
): Promise<RoomSnapshot> {
  await rpcAddBot(client, roomId);
  return getRoomState(client, roomId);
}

// Hapus satu bot oleh Host lalu kembalikan snapshot room terbaru.
export async function removeBotAndRefresh(
  client: RpcClientLike,
  roomId: string,
  botPlayerId: string,
): Promise<RoomSnapshot> {
  await rpcRemoveBot(client, roomId, botPlayerId);
  return getRoomState(client, roomId);
}

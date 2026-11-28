import { AppError } from './appError';
import {
  addBot,
  createRoom,
  getRoomState,
  joinRoom,
  kickPlayer,
  leaveRoom,
  removeBot,
  selectTeam,
  sendHeartbeat,
  setReady,
} from './roomService';
import type { RpcClientLike } from './roomService';

describe('roomService', () => {
  it('passes the code to join_room and maps ROOM_FULL to AppError', async () => {
    const rpc = jest
      .fn()
      .mockResolvedValueOnce({ data: { roomId: 'r1', code: 'ABC234' }, error: null })
      .mockResolvedValueOnce({ data: null, error: { code: 'ROOM_FULL' } });
    const client: RpcClientLike = { rpc };

    await joinRoom(client, 'abc234');
    expect(rpc).toHaveBeenCalledWith('join_room', { p_code: 'ABC234' });

    const errorPromise = joinRoom(client, 'ABC234');
    await expect(errorPromise).rejects.toThrow(AppError);
    await expect(errorPromise).rejects.toMatchObject({ code: 'ROOM_FULL' });
  });

  it('calls every lobby RPC with expected parameters', async () => {
    const rpc = jest.fn().mockResolvedValue({ data: {}, error: null });
    const client: RpcClientLike = { rpc };

    await createRoom(client, 'SPEED_BATTLE');
    await leaveRoom(client, 'r1');
    await kickPlayer(client, 'r1', 'p2');
    await selectTeam(client, 'r1', 'A');
    await setReady(client, 'r1', true);
    await addBot(client, 'r1');
    await removeBot(client, 'r1', 'b1');
    await sendHeartbeat(client, 'r1');
    await getRoomState(client, 'r1');

    expect(rpc).toHaveBeenCalledWith('create_room', { p_mode: 'SPEED_BATTLE' });
    expect(rpc).toHaveBeenCalledWith('leave_room', { p_room_id: 'r1' });
    expect(rpc).toHaveBeenCalledWith('kick_player', { p_room_id: 'r1', p_player_id: 'p2' });
    expect(rpc).toHaveBeenCalledWith('select_team', { p_room_id: 'r1', p_team: 'A' });
    expect(rpc).toHaveBeenCalledWith('set_ready', { p_room_id: 'r1', p_is_ready: true });
    expect(rpc).toHaveBeenCalledWith('add_bot', { p_room_id: 'r1' });
    expect(rpc).toHaveBeenCalledWith('remove_bot', { p_room_id: 'r1', p_player_id: 'b1' });
    expect(rpc).toHaveBeenCalledWith('heartbeat', { p_room_id: 'r1' });
    expect(rpc).toHaveBeenCalledWith('get_room_state', { p_room_id: 'r1' });
  });
});

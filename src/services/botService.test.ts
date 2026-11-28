import { addBotAndRefresh, removeBotAndRefresh } from './botService';
import type { RpcClientLike } from './roomService';

describe('botService', () => {
  it('memanggil add_bot dan remove_bot lalu menyegarkan snapshot room', async () => {
    const rpc = jest.fn().mockResolvedValue({ data: { roomId: 'r1', players: [] }, error: null });
    const client: RpcClientLike = { rpc };

    await addBotAndRefresh(client, 'r1');
    expect(rpc).toHaveBeenNthCalledWith(1, 'add_bot', { p_room_id: 'r1' });
    expect(rpc).toHaveBeenNthCalledWith(2, 'get_room_state', { p_room_id: 'r1' });

    await removeBotAndRefresh(client, 'r1', 'bot-1');
    expect(rpc).toHaveBeenNthCalledWith(3, 'remove_bot', {
      p_room_id: 'r1',
      p_player_id: 'bot-1',
    });
    expect(rpc).toHaveBeenNthCalledWith(4, 'get_room_state', { p_room_id: 'r1' });
  });
});

import { createSubmitAnswerService } from './submitAnswerService';
import type { RpcClientLike } from './roomService';

describe('submitAnswerService', () => {
  it('returns the all_answered flag and ignores a second call for the same round', async () => {
    const rpc = jest.fn().mockResolvedValue({ data: { all_answered: true }, error: null });
    const client: RpcClientLike = { rpc };
    const service = createSubmitAnswerService(client);

    const first = await service.submitAnswer({ roomId: 'r1', roundNo: 2, choiceId: 'c1' });
    const second = await service.submitAnswer({ roomId: 'r1', roundNo: 2, choiceId: 'c2' });

    expect(first).toEqual({ accepted: true, allAnswered: true });
    expect(second).toEqual({ accepted: false, allAnswered: false });
    expect(rpc).toHaveBeenCalledTimes(1);
  });
});

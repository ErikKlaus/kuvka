import { defaultSettingsFor } from '@game/roomSettings';
import { AppError } from './appError';
import { advanceRound, closeRound, configureRoom, startGame } from './gameEngineService';
import type { FunctionsClientLike } from './gameEngineService';

describe('gameEngineService', () => {
  it('invokes game-engine with the action name and maps errors to AppError', async () => {
    const invoke = jest
      .fn()
      .mockResolvedValueOnce({ data: {}, error: null })
      .mockResolvedValueOnce({ data: {}, error: null })
      .mockResolvedValueOnce({ data: {}, error: null })
      .mockResolvedValueOnce({ data: null, error: { code: 'NOT_HOST' } });
    const client: FunctionsClientLike = { functions: { invoke } };

    await configureRoom(client, 'r1', defaultSettingsFor('SPEED_BATTLE'));
    await startGame(client, 'r1');
    await closeRound(client, 'r1', 1);

    expect(invoke).toHaveBeenCalledWith('game-engine', {
      body: expect.objectContaining({ action: 'configure', roomId: 'r1' }),
    });
    expect(invoke).toHaveBeenCalledWith('game-engine', {
      body: { action: 'start', roomId: 'r1' },
    });
    expect(invoke).toHaveBeenCalledWith('game-engine', {
      body: { action: 'close', roomId: 'r1', roundNo: 1 },
    });

    const errorPromise = advanceRound(client, 'r1', 1);
    await expect(errorPromise).rejects.toThrow(AppError);
    await expect(errorPromise).rejects.toMatchObject({ code: 'NOT_HOST' });
  });
});

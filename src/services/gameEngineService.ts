import type {
  GameFinishedPayload,
  RoundClosedPayload,
  RoundStartedPayload,
} from '@game/realtimeEvents';
import type { RoomSettings } from '@game/roomSettings';
import { toAppError } from './appError';

export type GameEngineAction = 'configure' | 'start' | 'close' | 'next';

export interface FunctionsClientLike {
  readonly functions: {
    readonly invoke: (
      name: string,
      options: { body: Record<string, unknown> },
    ) => Promise<{ data: unknown; error: unknown }>;
  };
}

// Panggil Edge Function game-engine untuk aksi configure, start, close, atau next.
export async function invokeGameEngine<T = unknown>(
  client: FunctionsClientLike,
  action: GameEngineAction,
  payload: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await client.functions.invoke('game-engine', {
    body: { action, ...payload },
  });
  if (error) {
    const ctx = (error as { context?: { json?: () => Promise<unknown> } }).context;
    if (ctx && typeof ctx.json === 'function') {
      try {
        const body = await ctx.json();
        throw toAppError(body);
      } catch (inner) {
        if (inner instanceof Error && inner.name === 'AppError') {
          throw inner;
        }
      }
    }
    throw toAppError(error);
  }
  return data as T;
}

// Simpan Room Settings melalui game-engine aksi configure.
export function configureRoom(
  client: FunctionsClientLike,
  roomId: string,
  settings: RoomSettings,
): Promise<void> {
  return invokeGameEngine<void>(client, 'configure', { roomId, settings });
}

// Mulai pertandingan melalui game-engine aksi start.
export function startGame(
  client: FunctionsClientLike,
  roomId: string,
): Promise<{ readonly roundNo?: number; readonly round?: RoundStartedPayload }> {
  return invokeGameEngine<{ readonly roundNo?: number; readonly round?: RoundStartedPayload }>(
    client,
    'start',
    { roomId },
  );
}

// Minta penutupan ronde aktif melalui game-engine aksi close.
export function closeRound(
  client: FunctionsClientLike,
  roomId: string,
  roundNo: number,
): Promise<{
  readonly nextStatus?: string;
  readonly roundClosed?: RoundClosedPayload;
  readonly gameFinished?: GameFinishedPayload;
}> {
  return invokeGameEngine<{
    readonly nextStatus?: string;
    readonly roundClosed?: RoundClosedPayload;
    readonly gameFinished?: GameFinishedPayload;
  }>(client, 'close', { roomId, roundNo });
}

// Lanjut ke ronde berikutnya atau hasil akhir melalui game-engine aksi next.
export function advanceRound(
  client: FunctionsClientLike,
  roomId: string,
  roundNo: number,
): Promise<{ readonly roundNo?: number; readonly round?: RoundStartedPayload }> {
  return invokeGameEngine<{ readonly roundNo?: number; readonly round?: RoundStartedPayload }>(
    client,
    'next',
    { roomId, roundNo },
  );
}

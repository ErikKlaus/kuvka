import { COPY } from '@copy/copy';
import type { ErrorCode } from '@copy/copyStates';
import { ERROR_CODES } from '@copy/copyStates';
import { isGameErrorCode } from '@game/errorCodes';

const GAME_TO_COPY_CODE: Readonly<Record<string, ErrorCode>> = {
  ROOM_FULL: 'ROOM_FULL',
  ROOM_LOCKED: 'ROOM_LOCKED',
  ROOM_NOT_FOUND: 'ROOM_NOT_FOUND',
  ROOM_STARTED: 'ROOM_STARTED',
  KICKED: 'KICKED',
  NOT_HOST: 'NOT_HOST',
  NOT_MEMBER: 'NOT_MEMBER',
  RATE_LIMITED: 'RATE_LIMITED',
  INVALID_ROOM_CODE: 'INVALID_CODE',
  INVALID_CODE: 'INVALID_CODE',
  INVALID_DISPLAY_NAME: 'INVALID_NAME',
  INVALID_NAME: 'INVALID_NAME',
  INVALID_SETTINGS: 'INVALID_SETTINGS',
  NOT_ENOUGH_QUESTIONS: 'NOT_ENOUGH_QUESTIONS',
  NOT_ENOUGH_PLAYERS: 'NOT_ENOUGH_PLAYERS',
  NOT_ALL_READY: 'NOT_ALL_READY',
  ALREADY_ANSWERED: 'ALREADY_ANSWERED',
  ROUND_CLOSED: 'ROUND_CLOSED',
  NOT_YOUR_TURN: 'NOT_YOUR_TURN',
  GUESS_BEFORE_ANSWER: 'GUESS_BEFORE_ANSWER',
  UNAUTHENTICATED: 'UNAUTHORIZED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  NETWORK_OFFLINE: 'NETWORK_OFFLINE',
  AUTH_CANCELLED: 'AUTH_CANCELLED',
  LOGIN_CANCELLED: 'AUTH_CANCELLED',
  AUTH_FAILED: 'AUTH_FAILED',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  SERVER_ERROR: 'SERVER_ERROR',
};

// Galat terstruktur aplikasi dengan kode baku dan pesan ramah pemain dari copy.ts.
export class AppError extends Error {
  readonly code: ErrorCode;
  readonly userMessage: string;

  constructor(code: ErrorCode, detail?: string) {
    const userMessage = COPY.errorCodeToCopy[code];
    super(detail ?? userMessage);
    this.name = 'AppError';
    this.code = code;
    this.userMessage = userMessage;
  }
}

// Periksa apakah string merupakan ErrorCode yang dikenal. O(n)
function isCopyErrorCode(value: string): value is ErrorCode {
  return (ERROR_CODES as readonly string[]).includes(value);
}

// Ekstrak kode galat dari error Supabase, Edge Function, atau Error biasa. O(1)
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  const rawCode =
    typeof error === 'object' && error !== null
      ? ((error as { code?: unknown; message?: unknown }).code ??
        (error as { message?: unknown }).message)
      : typeof error === 'string'
        ? error
        : undefined;

  if (typeof rawCode === 'string') {
    const trimmed = rawCode.trim().toUpperCase();
    if (trimmed in GAME_TO_COPY_CODE) {
      return new AppError(GAME_TO_COPY_CODE[trimmed]!);
    }
    if (isCopyErrorCode(trimmed)) {
      return new AppError(trimmed);
    }
    if (isGameErrorCode(trimmed)) {
      return new AppError(GAME_TO_COPY_CODE[trimmed] ?? 'SERVER_ERROR');
    }
    for (const key of Object.keys(GAME_TO_COPY_CODE)) {
      if (trimmed.includes(key)) {
        return new AppError(GAME_TO_COPY_CODE[key]!);
      }
    }
  }

  return new AppError('SERVER_ERROR');
}

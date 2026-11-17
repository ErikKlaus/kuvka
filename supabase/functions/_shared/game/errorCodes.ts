// Kode galat server berbahasa Inggris (bagian 9.7, 10.8, 13).
export const GAME_ERROR_CODES = [
  'ROOM_FULL',
  'ROOM_LOCKED',
  'ROOM_NOT_FOUND',
  'ROOM_STARTED',
  'KICKED',
  'NOT_HOST',
  'NOT_MEMBER',
  'RATE_LIMITED',
  'INVALID_ROOM_CODE',
  'INVALID_SETTINGS',
  'INVALID_DISPLAY_NAME',
  'INVALID_DRAWING',
  'NOT_ENOUGH_QUESTIONS',
  'NOT_ENOUGH_PLAYERS',
  'NOT_ALL_READY',
  'BOTS_NOT_ALLOWED',
  'ALREADY_ANSWERED',
  'ANSWERS_NOT_OPEN',
  'ROUND_CLOSED',
  'NOT_YOUR_TURN',
  'GUESS_BEFORE_ANSWER',
  'SCORE_TOO_HIGH',
  'CLOSE_NOT_ALLOWED',
  'STATUS_CONFLICT',
  'UNAUTHENTICATED',
  'SERVER_ERROR',
] as const;

// Tipe union kode galat.
export type GameErrorCode = (typeof GAME_ERROR_CODES)[number];

// Peta kode galat ke kunci copy, app memetakan kunci ke copy.ts.
export const ERROR_COPY_KEYS: Readonly<Record<GameErrorCode, string>> = {
  ROOM_FULL: 'ROOM_FULL',
  ROOM_LOCKED: 'ROOM_LOCKED',
  ROOM_NOT_FOUND: 'ROOM_NOT_FOUND',
  ROOM_STARTED: 'ROOM_STARTED',
  KICKED: 'KICKED',
  NOT_HOST: 'NOT_HOST',
  NOT_MEMBER: 'SERVER_ERROR',
  RATE_LIMITED: 'RATE_LIMITED',
  INVALID_ROOM_CODE: 'ROOM_NOT_FOUND',
  INVALID_SETTINGS: 'INVALID_SETTINGS',
  INVALID_DISPLAY_NAME: 'DISPLAY_NAME_INVALID',
  INVALID_DRAWING: 'SERVER_ERROR',
  NOT_ENOUGH_QUESTIONS: 'NOT_ENOUGH_QUESTIONS',
  NOT_ENOUGH_PLAYERS: 'CANNOT_START',
  NOT_ALL_READY: 'CANNOT_START',
  BOTS_NOT_ALLOWED: 'BOTS_NOT_ALLOWED',
  ALREADY_ANSWERED: 'SERVER_ERROR',
  ANSWERS_NOT_OPEN: 'SERVER_ERROR',
  ROUND_CLOSED: 'TIMES_UP',
  NOT_YOUR_TURN: 'TURN_PARTNER',
  GUESS_BEFORE_ANSWER: 'SERVER_ERROR',
  SCORE_TOO_HIGH: 'SERVER_ERROR',
  CLOSE_NOT_ALLOWED: 'SERVER_ERROR',
  STATUS_CONFLICT: 'SERVER_ERROR',
  UNAUTHENTICATED: 'LOGIN_FAILED',
  SERVER_ERROR: 'SERVER_ERROR',
};

// Memeriksa apakah string dari server adalah kode galat dikenal. O(n) untuk n kode.
export function isGameErrorCode(value: string): value is GameErrorCode {
  return (GAME_ERROR_CODES as readonly string[]).includes(value);
}

// Kunci copy untuk kode apa pun, kode tak dikenal jatuh ke SERVER_ERROR.
export function copyKeyFor(value: string): string {
  return isGameErrorCode(value) ? ERROR_COPY_KEYS[value] : ERROR_COPY_KEYS.SERVER_ERROR;
}

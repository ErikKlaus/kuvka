import { DISPLAY_NAME_LENGTH } from './limits.ts';
import { ROOM_CODE_ALPHABET, ROOM_CODE_LENGTH } from './roomStatus.ts';

// Pola kode room 6 karakter tanpa 0, O, 1, I.
export const ROOM_CODE_PATTERN = new RegExp(`^[${ROOM_CODE_ALPHABET}]{${ROOM_CODE_LENGTH}}$`);

// Skema dan jalur tautan undangan.
export const INVITE_LINK_PREFIX = 'kuvka://r/';

// Pola tautan undangan, parameter lain diabaikan.
export const INVITE_LINK_PATTERN = new RegExp(
  `^${INVITE_LINK_PREFIX}([${ROOM_CODE_ALPHABET}]{${ROOM_CODE_LENGTH}})(?:[?#].*)?$`,
);

// Memeriksa kode room.
export function isValidRoomCode(code: string): boolean {
  return ROOM_CODE_PATTERN.test(code);
}

// Memeriksa nama tampilan: 1 sampai 20 karakter setelah dipangkas.
export function isValidDisplayName(name: string): boolean {
  const length = name.trim().length;
  return length >= DISPLAY_NAME_LENGTH.min && length <= DISPLAY_NAME_LENGTH.max;
}

// Mengambil kode dari tautan undangan, null bila tidak sah.
export function parseInviteLink(link: string): string | null {
  const match = INVITE_LINK_PATTERN.exec(link);
  return match ? match[1] : null;
}

// Membentuk tautan undangan dari kode.
export function buildInviteLink(code: string): string {
  return `${INVITE_LINK_PREFIX}${code}`;
}

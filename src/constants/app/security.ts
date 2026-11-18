// Batas laju sisi klien untuk join_room, sejajar dengan batas server.
export const CLIENT_RATE_LIMITS = {
  joinRoomMaxPerWindow: 10,
  joinRoomWindowMs: 60000,
} as const;

// Batas panjang nama tampilan.
export const DISPLAY_NAME_LIMITS = {
  minLength: 1,
  maxLength: 20,
} as const;

// Pola kode room: 6 karakter huruf kapital dan angka tanpa 0, O, 1, I.
export const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{6}$/;

// Panjang kode room.
export const ROOM_CODE_LENGTH = 6;

// Protokol jaringan yang diizinkan.
export const ALLOWED_PROTOCOLS = {
  http: 'https:',
  websocket: 'wss:',
} as const;

// Nama peran Supabase yang relevan bagi aplikasi.
export const SUPABASE_ROLES = {
  client: 'authenticated',
  anonymous: 'anon',
  serverOnly: 'service_role',
} as const;

// Data yang tidak boleh masuk log.
export const LOG_FORBIDDEN_DATA = [
  'accessToken',
  'refreshToken',
  'googleIdToken',
  'email',
] as const;

// Prinsip keamanan aplikasi sebagai daftar tetap.
export const SECURITY_PRINCIPLES = {
  isRlsRequired: true,
  isClientWriteToGameTablesAllowed: false,
  isServiceRoleKeyInAppAllowed: false,
  isR2KeyInAppAllowed: false,
  isTokenLoggingAllowed: false,
  isSessionEncryptedAtRest: true,
  isInviteExtraParamsIgnored: true,
  isDisplayNamePlainTextOnly: true,
} as const;

// Periksa kode room sesuai pola. O(1)
export function isValidRoomCode(code: string): boolean {
  return ROOM_CODE_PATTERN.test(code);
}

// Periksa nama tampilan sesuai batas panjang setelah dipangkas. O(n)
export function isValidDisplayName(name: string): boolean {
  const length = name.trim().length;
  return length >= DISPLAY_NAME_LIMITS.minLength && length <= DISPLAY_NAME_LIMITS.maxLength;
}

// Periksa URL memakai HTTPS. O(n)
export function isSecureHttpUrl(url: string): boolean {
  return url.startsWith(`${ALLOWED_PROTOCOLS.http}//`);
}

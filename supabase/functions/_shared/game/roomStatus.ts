import type { GameMode } from './gameMode.ts';

// Status room pada mesin status (bagian 4.8).
export const ROOM_STATUSES = ['LOBBY', 'COUNTDOWN', 'QUESTION', 'REVEAL', 'FINISHED'] as const;

// Tipe union status room.
export type RoomStatus = (typeof ROOM_STATUSES)[number];

// Transisi sah: ronde berulang QUESTION-REVEAL, Survival boleh FINISHED lebih awal.
export const ROOM_STATUS_TRANSITIONS: Readonly<Record<RoomStatus, readonly RoomStatus[]>> = {
  LOBBY: ['COUNTDOWN'],
  COUNTDOWN: ['QUESTION'],
  QUESTION: ['REVEAL', 'FINISHED'],
  REVEAL: ['QUESTION', 'FINISHED'],
  FINISHED: ['LOBBY'],
};

// Memeriksa apakah perpindahan status sah.
export function canTransition(from: RoomStatus, to: RoomStatus): boolean {
  return ROOM_STATUS_TRANSITIONS[from].includes(to);
}

// Durasi hitung mundur sebelum ronde pertama, milidetik.
export const COUNTDOWN_MS = 3000;

// Durasi layar hasil ronde standar, milidetik.
export const REVEAL_MS = 3000;

// Durasi layar hasil Heart to Heart, milidetik.
export const REVEAL_HEART_TO_HEART_MS = 5000;

// Durasi layar hasil Study Case atau jawaban panjang, milidetik.
export const REVEAL_STUDY_CASE_MS = 8000;

// Durasi layar hasil Doodle Date, milidetik.
export const REVEAL_DOODLE_MS = 8000;

// Menentukan durasi REVEAL menurut mode dan gaya soal.
export function revealMs(mode: GameMode, isStudyCase: boolean): number {
  if (mode === 'DOODLE_DATE' || isStudyCase) {
    return REVEAL_STUDY_CASE_MS;
  }
  return mode === 'HEART_TO_HEART' ? REVEAL_HEART_TO_HEART_MS : REVEAL_MS;
}

// Kapasitas maksimum room.
export const MAX_PLAYERS_PER_ROOM = 4;

// Panjang kode room.
export const ROOM_CODE_LENGTH = 6;

// Alfabet kode room tanpa 0, O, 1, I.
export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Umur maksimum room yang belum selesai sebelum dibersihkan, milidetik.
export const ROOM_MAX_AGE_MS = 2 * 60 * 60 * 1000;

// Tenggat snapshot tanpa event sebelum klien mengambil ulang, milidetik.
export const SNAPSHOT_STALE_MS = 2000;

// Tenggang manusia terhubung di bawah minimum sebelum gim berakhir, milidetik.
export const DISCONNECT_END_MS = 30000;

// Minimum manusia terhubung agar gim berlanjut pada room tanpa bot.
export const MIN_CONNECTED_HUMANS = 2;

// Minimum manusia terhubung agar gim berlanjut pada room dengan bot.
export const MIN_CONNECTED_HUMANS_WITH_BOT = 1;

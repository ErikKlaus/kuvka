import type { TeamId } from './gameMode.ts';

// Nama event Realtime (bagian 7.7).
export const REALTIME_EVENTS = {
  roomState: 'room.state',
  roundStarted: 'round.started',
  roundClosed: 'round.closed',
  gameFinished: 'game.finished',
  arcadeScores: 'arcade.scores',
} as const;

// Tipe union nama event.
export type RealtimeEventName = (typeof REALTIME_EVENTS)[keyof typeof REALTIME_EVENTS];

// Batas payload round.started Quick dalam byte.
export const PAYLOAD_LIMIT_QUICK_BYTES = 1024;

// Batas payload round.started Study Case dalam byte.
export const PAYLOAD_LIMIT_STUDY_CASE_BYTES = 2048;

// Nama channel room.
export function roomChannel(roomId: string): string {
  return `room:${roomId}`;
}

// Nama channel pasangan untuk rincian jawaban privat.
export function teamChannel(roomId: string, team: TeamId): string {
  return `room:${roomId}:team:${team}`;
}

// Payload dasar: setiap event membawa round_no.
export interface BaseEventPayload {
  readonly round_no: number;
}

// Satu pemain pada klasemen.
export interface StandingEntry {
  readonly player_id: string;
  readonly score: number;
}

// Payload round.started: soal tanpa kunci jawaban dan waktu server.
export interface RoundStartedPayload extends BaseEventPayload {
  readonly question_id: string;
  readonly context: string | null;
  readonly text: string;
  readonly choices: readonly { readonly id: string; readonly text: string }[];
  readonly image_path: string | null;
  readonly answers_open_ms: number;
  readonly deadline_ms: number | null;
  readonly server_now_ms: number;
  readonly responder_ids: readonly string[];
  readonly bot_lock_ms: Readonly<Record<string, number>>;
  readonly theme?: string;
  readonly seed?: number;
}

// Rekap pilihan dan tebakan satu pemain pada mode pasangan.
export interface PartnerRecapEntry {
  readonly answer_choice_id: string | null;
  readonly guess_choice_id: string | null;
}

// Payload round.closed: hasil ronde.
export interface RoundClosedPayload extends BaseEventPayload {
  readonly correct_choice_id: string | null;
  readonly matches: Readonly<Record<string, boolean>>;
  readonly round_scores: Readonly<Record<string, number>>;
  readonly lives: Readonly<Record<string, number>>;
  readonly standings: readonly StandingEntry[];
  readonly next_image_path: string | null;
  readonly partner_recap?: Readonly<Record<string, PartnerRecapEntry>>;
  readonly perfect_sync_pairs?: readonly TeamId[];
}

// Payload game.finished: klasemen akhir dan pemenang.
export interface GameFinishedPayload extends BaseEventPayload {
  readonly standings: readonly StandingEntry[];
  readonly winner_ids: readonly string[];
}

// Payload arcade.scores dari klien.
export interface ArcadeScoresPayload extends BaseEventPayload {
  readonly player_id: string;
  readonly score: number;
}

// Memeriksa ukuran payload terhadap batas gaya soal. O(n) untuk n byte.
export function isPayloadWithinLimit(payload: unknown, isStudyCase: boolean): boolean {
  const limit = isStudyCase ? PAYLOAD_LIMIT_STUDY_CASE_BYTES : PAYLOAD_LIMIT_QUICK_BYTES;
  return new TextEncoder().encode(JSON.stringify(payload)).length <= limit;
}

// Klien mengabaikan event dengan round_no lebih lama dari state saat ini.
export function isStaleEvent(eventRound: number, currentRound: number): boolean {
  return eventRound < currentRound;
}

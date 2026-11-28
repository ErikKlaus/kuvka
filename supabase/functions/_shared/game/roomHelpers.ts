import { ROOM_CODE_ALPHABET, ROOM_CODE_LENGTH } from './roomStatus.ts';

// Bangkitkan kode room 6 karakter dari alfabet tanpa 0, O, 1, I. O(1)
export function generateRoomCode(rng: () => number = Math.random): string {
  let code = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i += 1) {
    const idx = Math.floor(rng() * ROOM_CODE_ALPHABET.length);
    code += ROOM_CODE_ALPHABET[idx] ?? ROOM_CODE_ALPHABET[0];
  }
  return code;
}

export interface HostCandidate {
  readonly id: string;
  readonly isBot: boolean;
  readonly joinedAtMs: number;
}

// Pilih host berikutnya: pemain manusia yang bergabung paling awal, melewati bot. O(n log n)
export function pickNextHost(
  players: readonly HostCandidate[],
  leavingPlayerId: string,
): string | null {
  const remainingHumans = players
    .filter((p) => !p.isBot && p.id !== leavingPlayerId)
    .sort((a, b) => a.joinedAtMs - b.joinedAtMs);
  return remainingHumans[0]?.id ?? null;
}

// Hash string menjadi seed 32-bit tak bertanda dengan FNV-1a. O(n)
export function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// Generator bilangan acak deterministik mulberry32 dalam rentang [0, 1). O(1)
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

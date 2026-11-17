// Kelompok layar sesuai peta layar PRD bagian 11.
export const SCREEN_GROUP_IDS = [
  'ASSET',
  'MAIN',
  'MODE',
  'PROFILE',
  'NEGATIVE',
  'REQUIRED',
  'STUDY_CASE',
] as const;

// Tipe nama kelompok layar.
export type ScreenGroup = (typeof SCREEN_GROUP_IDS)[number];

// Kode layar per kelompok dalam urutan kanvas; M5 dan M7 masing-masing dua layar (A dan B).
export const SCREEN_GROUPS = {
  ASSET: ['A1', 'A2'],
  MAIN: ['01', '02', '03', '04', '05', '06'],
  MODE: ['M1', 'M2', 'M3', 'M4', 'M5A', 'M5B', 'M6', 'M7A', 'M7B', 'M8'],
  PROFILE: ['P1', 'P2', 'P3'],
  NEGATIVE: ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9', 'N10', 'N11', 'N12'],
  REQUIRED: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9'],
  STUDY_CASE: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'],
} as const satisfies Record<ScreenGroup, readonly string[]>;

// Union lengkap kode layar turunan dari daftar kelompok.
export type ScreenCode = (typeof SCREEN_GROUPS)[ScreenGroup][number];

// Daftar datar semua kode layar mengikuti urutan kelompok. O(n)
export function listScreenCodes(): readonly ScreenCode[] {
  return SCREEN_GROUP_IDS.flatMap((group) => SCREEN_GROUPS[group]);
}

// Cari kelompok pemilik kode layar. O(g)
export function groupOf(code: ScreenCode): ScreenGroup {
  const found = SCREEN_GROUP_IDS.find((group) =>
    (SCREEN_GROUPS[group] as readonly ScreenCode[]).includes(code),
  );
  if (found === undefined) throw new Error(`NO_GROUP_FOR_${code}`);
  return found;
}

// Hitung jumlah layar pada satu kelompok. O(1)
export function countScreensInGroup(group: ScreenGroup): number {
  return SCREEN_GROUPS[group].length;
}

// Hitung jumlah layar semua kelompok sesuai urutan kelompok. O(g)
export function groupCounts(): readonly { group: ScreenGroup; count: number }[] {
  return SCREEN_GROUP_IDS.map((group) => ({ group, count: countScreensInGroup(group) }));
}

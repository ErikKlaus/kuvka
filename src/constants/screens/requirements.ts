import type { ScreenCode } from './screenGroups';

// Rilis R1 sampai R6 dari PRD bagian 6.
export const RELEASE_IDS = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6'] as const;

// Tipe rilis.
export type Release = (typeof RELEASE_IDS)[number];

// Prioritas kebutuhan dari PRD bagian 0.
export const PRIORITY_IDS = ['P0', 'P1', 'P2'] as const;

// Tipe prioritas.
export type Priority = (typeof PRIORITY_IDS)[number];

// Bentuk satu kebutuhan; layar kosong berarti kebutuhan tanpa layar dan wajib memuat note.
export type Requirement = {
  readonly id: string;
  readonly title: string;
  readonly priority: Priority;
  readonly release: Release;
  readonly screens: readonly ScreenCode[];
  readonly claudeMdSection: string;
  readonly note?: string;
};

const NOT_RECORDED = 'Not recorded (PRD 15)';

const RAW_REQUIREMENTS = [
  { id: 'FR-AUTH-01', title: 'Google login', priority: 'P0', release: 'R1', screens: ['01'], claudeMdSection: '7.6' },
  { id: 'FR-AUTH-02', title: 'Persistent session', priority: 'P0', release: 'R1', screens: ['N1', '02'], claudeMdSection: '7.6' },
  { id: 'FR-AUTH-03', title: 'Failed or cancelled login', priority: 'P0', release: 'R1', screens: ['N2'], claudeMdSection: '10.8' },
  { id: 'FR-AUTH-04', title: 'Onboarding', priority: 'P1', release: 'R1', screens: ['W1'], claudeMdSection: NOT_RECORDED },
  { id: 'FR-AUTH-05', title: 'Privacy consent', priority: 'P1', release: 'R1', screens: ['W2'], claudeMdSection: NOT_RECORDED },
  { id: 'FR-AUTH-06', title: 'Sign out', priority: 'P0', release: 'R1', screens: ['P1', 'P3'], claudeMdSection: '7.6' },
  { id: 'FR-ROOM-01', title: 'Create room', priority: 'P0', release: 'R1', screens: ['02', '03'], claudeMdSection: '4.1' },
  { id: 'FR-ROOM-02', title: 'Join by code', priority: 'P0', release: 'R1', screens: ['02', '03'], claudeMdSection: '4.1, 8' },
  { id: 'FR-ROOM-03', title: 'Four player limit', priority: 'P0', release: 'R1', screens: ['N12'], claudeMdSection: '8' },
  { id: 'FR-ROOM-04', title: 'Join failure messages', priority: 'P0', release: 'R1', screens: ['N12'], claudeMdSection: '10.8' },
  { id: 'FR-ROOM-05', title: 'Invite link', priority: 'P1', release: 'R1', screens: ['01', '03'], claudeMdSection: '7.6' },
  { id: 'FR-ROOM-06', title: 'Share code', priority: 'P0', release: 'R1', screens: ['03'], claudeMdSection: '10.4' },
  { id: 'FR-ROOM-07', title: 'Host handover', priority: 'P0', release: 'R1', screens: ['03', 'W7'], claudeMdSection: '4.1' },
  { id: 'FR-ROOM-08', title: 'Join attempt rate limit', priority: 'P1', release: 'R1', screens: ['N12'], claudeMdSection: '13' },
  { id: 'FR-LOBBY-01', title: 'Ready status and team', priority: 'P0', release: 'R1', screens: ['03'], claudeMdSection: '4.2, 7.7' },
  { id: 'FR-LOBBY-02', title: 'Start conditions', priority: 'P0', release: 'R1', screens: ['N5'], claudeMdSection: '4.10' },
  { id: 'FR-LOBBY-03', title: 'Host-only settings', priority: 'P0', release: 'R1', screens: ['04'], claudeMdSection: '4.10' },
  { id: 'FR-LOBBY-04', title: 'Invalid setting choices', priority: 'P0', release: 'R1', screens: ['N6'], claudeMdSection: '4.10' },
  { id: 'FR-LOBBY-05', title: 'Lock room', priority: 'P1', release: 'R1', screens: ['03', '04'], claudeMdSection: '4.10' },
  { id: 'FR-LOBBY-06', title: 'Kick player', priority: 'P1', release: 'R1', screens: ['N5', 'N12'], claudeMdSection: '4.1' },
  { id: 'FR-LOBBY-07', title: 'How to play sheet', priority: 'P1', release: 'R1', screens: ['W3'], claudeMdSection: NOT_RECORDED },
  { id: 'FR-LOBBY-08', title: 'Play again', priority: 'P0', release: 'R1', screens: ['05'], claudeMdSection: '4.1' },
  { id: 'FR-GAME-01', title: 'Simultaneous question', priority: 'P0', release: 'R1', screens: ['W4', 'M1'], claudeMdSection: '7.7' },
  { id: 'FR-GAME-02', title: 'Single answer', priority: 'P0', release: 'R1', screens: ['M1'], claudeMdSection: '8' },
  { id: 'FR-GAME-03', title: 'Server time', priority: 'P0', release: 'R1', screens: ['M1'], claudeMdSection: '7.8, 8' },
  { id: 'FR-GAME-04', title: 'Round closed once', priority: 'P0', release: 'R1', screens: ['W5'], claudeMdSection: '8' },
  { id: 'FR-GAME-05', title: 'Hidden answer key', priority: 'P0', release: 'R1', screens: ['M1'], claudeMdSection: '7.5' },
  { id: 'FR-GAME-06', title: 'Early close', priority: 'P0', release: 'R1', screens: ['M1'], claudeMdSection: '4.3' },
  { id: 'FR-GAME-07', title: 'Time is up', priority: 'P0', release: 'R1', screens: ['N7'], claudeMdSection: '4.3' },
  { id: 'FR-GAME-08', title: 'Round result', priority: 'P0', release: 'R1', screens: ['W5'], claudeMdSection: '4.3' },
  { id: 'FR-GAME-09', title: 'Final result', priority: 'P0', release: 'R1', screens: ['05'], claudeMdSection: '4.3' },
  { id: 'FR-GAME-10', title: 'Leave during game', priority: 'P0', release: 'R1', screens: ['W7'], claudeMdSection: '9.8' },
  { id: 'FR-MODE-01', title: 'Speed Battle', priority: 'P0', release: 'R1', screens: ['M1', 'S1'], claudeMdSection: '4.3' },
  { id: 'FR-MODE-02', title: 'Survival', priority: 'P1', release: 'R2', screens: ['M2', 'S2'], claudeMdSection: '4.6' },
  { id: 'FR-MODE-03', title: 'Tag Team', priority: 'P1', release: 'R2', screens: ['M3', 'S3'], claudeMdSection: '4.7' },
  { id: 'FR-MODE-04', title: 'Know Your Partner', priority: 'P1', release: 'R3', screens: ['M4', 'S4'], claudeMdSection: '4.4' },
  { id: 'FR-MODE-05', title: 'Heart to Heart', priority: 'P1', release: 'R3', screens: ['M5A', 'M5B', 'S5', 'S6'], claudeMdSection: '4.13' },
  { id: 'FR-MODE-06', title: 'Heart to Heart privacy', priority: 'P1', release: 'R3', screens: ['M5A', 'M5B'], claudeMdSection: '4.13, 7.7' },
  { id: 'FR-MODE-07', title: 'This or That', priority: 'P1', release: 'R3', screens: ['M6', 'S7'], claudeMdSection: '4.5' },
  { id: 'FR-MODE-08', title: 'Doodle Date', priority: 'P2', release: 'R4', screens: ['M7A', 'M7B', 'S8'], claudeMdSection: '4.14' },
  { id: 'FR-MODE-09', title: 'Arcade Rush', priority: 'P2', release: 'R4', screens: ['M8'], claudeMdSection: '4.15' },
  { id: 'FR-BOT-01', title: 'Add bot', priority: 'P1', release: 'R2', screens: ['03'], claudeMdSection: '4.11' },
  { id: 'FR-BOT-02', title: 'No bots in couple modes', priority: 'P1', release: 'R2', screens: ['N5', 'N6'], claudeMdSection: '4.10' },
  { id: 'FR-BOT-03', title: 'Bot level', priority: 'P1', release: 'R2', screens: ['04'], claudeMdSection: '4.11' },
  { id: 'FR-BOT-04', title: 'Bots excluded from stats', priority: 'P1', release: 'R2', screens: ['W6'], claudeMdSection: '4.11' },
  { id: 'FR-CASE-01', title: 'Question style', priority: 'P1', release: 'R2', screens: ['04'], claudeMdSection: '4.16' },
  { id: 'FR-CASE-02', title: 'Reading time', priority: 'P1', release: 'R2', screens: ['S2'], claudeMdSection: '4.16' },
  { id: 'FR-CASE-03', title: 'Long text layout', priority: 'P1', release: 'R2', screens: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'], claudeMdSection: '10.9' },
  { id: 'FR-CASE-04', title: 'Serious question notice', priority: 'P1', release: 'R3', screens: ['03'], claudeMdSection: '4.16' },
  { id: 'FR-CASE-05', title: 'Pause after result', priority: 'P2', release: 'R3', screens: ['S6'], claudeMdSection: '4.16' },
  { id: 'FR-GAL-01', title: 'Saved drawings', priority: 'P2', release: 'R4', screens: ['06'], claudeMdSection: '4.14' },
  { id: 'FR-GAL-02', title: 'Room members only', priority: 'P2', release: 'R4', screens: ['06'], claudeMdSection: '7.5' },
  { id: 'FR-GAL-03', title: 'Save to phone', priority: 'P2', release: 'R4', screens: ['W9'], claudeMdSection: '19.7' },
  { id: 'FR-GAL-04', title: 'Delete drawing', priority: 'P2', release: 'R4', screens: ['N10'], claudeMdSection: '4.14' },
  { id: 'FR-GAL-05', title: 'Empty gallery', priority: 'P2', release: 'R4', screens: ['N9'], claudeMdSection: '10.8' },
  { id: 'FR-GAL-06', title: 'Paged gallery', priority: 'P2', release: 'R4', screens: ['06'], claudeMdSection: '9.9' },
  { id: 'FR-PROF-01', title: 'Profile', priority: 'P1', release: 'R5', screens: ['P1'], claudeMdSection: '10.7' },
  { id: 'FR-PROF-02', title: 'Edit profile', priority: 'P1', release: 'R5', screens: ['P2'], claudeMdSection: '10.7' },
  { id: 'FR-PROF-03', title: 'Play history', priority: 'P1', release: 'R5', screens: ['W6'], claudeMdSection: NOT_RECORDED },
  { id: 'FR-PROF-07', title: 'Paged play history', priority: 'P1', release: 'R5', screens: ['W6'], claudeMdSection: '9.9' },
  { id: 'FR-PROF-04', title: 'Device settings', priority: 'P1', release: 'R5', screens: ['P3'], claudeMdSection: '10.7' },
  { id: 'FR-PROF-05', title: 'Delete all drawings', priority: 'P2', release: 'R5', screens: ['P3', 'N10'], claudeMdSection: '10.7' },
  { id: 'FR-PROF-06', title: 'Delete account', priority: 'P1', release: 'R5', screens: ['W8'], claudeMdSection: '10.7' },
  { id: 'FR-NEG-01', title: 'Offline', priority: 'P0', release: 'R1', screens: ['N3'], claudeMdSection: '10.8' },
  { id: 'FR-NEG-02', title: 'Reconnecting', priority: 'P0', release: 'R1', screens: ['N4'], claudeMdSection: '4.9, 7.7' },
  { id: 'FR-NEG-03', title: 'Player away', priority: 'P0', release: 'R1', screens: ['N8'], claudeMdSection: '4.9' },
  { id: 'FR-NEG-04', title: 'Unexpected error', priority: 'P0', release: 'R1', screens: ['N11'], claudeMdSection: '10.8' },
  { id: 'FR-NEG-05', title: 'Question image failed to load', priority: 'P1', release: 'R2', screens: ['M1'], claudeMdSection: '7.11' },
  { id: 'FR-NEG-06', title: 'Permanent action confirmation', priority: 'P1', release: 'R1', screens: ['N10', 'W7', 'W8'], claudeMdSection: '10.8' },
  { id: 'NFR-RT-01', title: 'Round events arrive simultaneously', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '7.7', note: 'Cross-cutting realtime quality' },
  { id: 'NFR-RT-02', title: 'Server is the source of truth', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '7.8', note: 'Cross-cutting realtime quality' },
  { id: 'NFR-RT-03', title: 'Resilient to lost events', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '7.7', note: 'Cross-cutting realtime quality' },
  { id: 'NFR-RT-04', title: 'No race conditions', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '8', note: 'Cross-cutting realtime quality' },
  { id: 'NFR-RT-05', title: 'WebSocket as the realtime transport', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '6, 7.7', note: 'Cross-cutting realtime quality' },
  { id: 'NFR-PAGE-01', title: 'Backend pagination with cursors', priority: 'P1', release: 'R4', screens: [], claudeMdSection: '9.9', note: 'Applies to Gallery and play history' },
  { id: 'NFR-PERF-01', title: 'Meet performance budget', priority: 'P0', release: 'R6', screens: [], claudeMdSection: '19.1, 19.2', note: 'Cross-cutting performance' },
  { id: 'NFR-PERF-02', title: 'Automatic Lite Mode', priority: 'P1', release: 'R6', screens: [], claudeMdSection: '19.4', note: 'Setting surfaces on P3' },
  { id: 'NFR-SEC-01', title: 'RLS on all tables', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '7.5, 13', note: 'Backend only' },
  { id: 'NFR-SEC-02', title: 'No service keys in app or repo', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '13', note: 'Backend only' },
  { id: 'NFR-PRIV-01', title: 'Minimal stored data', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '7.6', note: 'Disclosed on W2' },
  { id: 'NFR-PRIV-02', title: 'Self-service deletion', priority: 'P1', release: 'R5', screens: [], claudeMdSection: '10.7', note: 'Covered by FR-PROF-05 and FR-PROF-06' },
  { id: 'NFR-A11Y-01', title: 'Touch targets, contrast, labels', priority: 'P1', release: 'R6', screens: [], claudeMdSection: '10.3, 10.5', note: 'Applies to every screen' },
  { id: 'NFR-A11Y-02', title: 'No clipped text at 1.3x font scale', priority: 'P1', release: 'R6', screens: [], claudeMdSection: '9.8, 10.9', note: 'Applies to every screen' },
  { id: 'NFR-COST-01', title: 'Free tier services only', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '12', note: 'Infrastructure only' },
  { id: 'NFR-STACK-01', title: 'React Native, Supabase and Cloudflare R2 only', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '6', note: 'Infrastructure only' },
  { id: 'NFR-QUAL-01', title: 'Code standards', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '9', note: 'Process requirement' },
  { id: 'NFR-QUAL-02', title: 'Test-driven development', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '11', note: 'Process requirement' },
  { id: 'NFR-COMPAT-01', title: 'Android 8+, portrait, 320 to 430 dp', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '9.8, 19.1', note: 'Applies to every screen' },
  { id: 'CR-01', title: 'Minimum 60 active questions per category', priority: 'P0', release: 'R2', screens: [], claudeMdSection: '4.12, 4.16', note: 'Content requirement' },
  { id: 'CR-02', title: 'Provable answer keys', priority: 'P0', release: 'R2', screens: [], claudeMdSection: '4.16', note: 'Content requirement' },
  { id: 'CR-03', title: 'Neutral couple mode questions', priority: 'P1', release: 'R3', screens: [], claudeMdSection: '4.16', note: 'Content requirement' },
  { id: 'CR-04', title: 'Forbidden topics', priority: 'P0', release: 'R2', screens: [], claudeMdSection: '4.4, 4.16', note: 'Content requirement' },
  { id: 'CR-05', title: 'Warm casual tone', priority: 'P1', release: 'R2', screens: [], claudeMdSection: '4.12, 5', note: 'Content requirement' },
  { id: 'CR-06', title: 'Editable in Supabase Table Editor', priority: 'P1', release: 'R2', screens: [], claudeMdSection: '7.10', note: 'Content requirement' },
  { id: 'CR-07', title: 'All UI text from copy.ts', priority: 'P0', release: 'R1', screens: [], claudeMdSection: '5, 9.7', note: 'Applies to every screen' },
] as const satisfies readonly Requirement[];

// Id kebutuhan turunan dari daftar mentah.
export type RequirementId = (typeof RAW_REQUIREMENTS)[number]['id'];

// Semua kebutuhan FR, NFR, dan CR dari PRD.
export const REQUIREMENTS: readonly (Requirement & { readonly id: RequirementId })[] = RAW_REQUIREMENTS;

// Saring kebutuhan menurut rilis. O(n)
export function requirementsByRelease(release: Release): readonly Requirement[] {
  return REQUIREMENTS.filter((item) => item.release === release);
}

// Saring kebutuhan menurut prioritas. O(n)
export function requirementsByPriority(priority: Priority): readonly Requirement[] {
  return REQUIREMENTS.filter((item) => item.priority === priority);
}

// Ambil layar yang terkait satu kebutuhan; kosong bila tidak ditemukan. O(n)
export function screensForRequirement(id: RequirementId): readonly ScreenCode[] {
  return REQUIREMENTS.find((item) => item.id === id)?.screens ?? [];
}

// Ambil id kebutuhan yang merujuk satu layar. O(n)
export function requirementIdsForScreen(code: ScreenCode): readonly RequirementId[] {
  return REQUIREMENTS.filter((item) => item.screens.includes(code)).map((item) => item.id);
}

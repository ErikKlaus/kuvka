// Daftar mode gim sesuai bagian 4.10, urutan sama dengan pilihan Game Mode di lobi.
export const GAME_MODES = [
  'SPEED_BATTLE',
  'KNOW_YOUR_PARTNER',
  'HEART_TO_HEART',
  'THIS_OR_THAT',
  'SURVIVAL',
  'TAG_TEAM',
  'DOODLE_DATE',
  'ARCADE_RUSH',
] as const;

// Tipe union mode gim turunan dari daftar GAME_MODES.
export type GameMode = (typeof GAME_MODES)[number];

// Mode bawaan saat room baru dibuat.
export const DEFAULT_GAME_MODE: GameMode = 'SPEED_BATTLE';

// Nama tampilan Inggris tiap mode, sama dengan label Room Settings.
export const GAME_MODE_NAMES: Record<GameMode, string> = {
  SPEED_BATTLE: 'Speed Battle',
  KNOW_YOUR_PARTNER: 'Know Your Partner',
  HEART_TO_HEART: 'Heart to Heart',
  THIS_OR_THAT: 'This or That',
  SURVIVAL: 'Survival',
  TAG_TEAM: 'Tag Team',
  DOODLE_DATE: 'Doodle Date',
  ARCADE_RUSH: 'Arcade Rush',
};

// Identitas tim pada room 4 pemain.
export const TEAM_IDS = ['A', 'B'] as const;

// Tipe union identitas tim.
export type TeamId = (typeof TEAM_IDS)[number];

// Type guard untuk memastikan string dari luar adalah mode sah. O(n) untuk n mode.
export function isGameMode(value: string): value is GameMode {
  return (GAME_MODES as readonly string[]).includes(value);
}

import type { ScreenCode } from './screenGroups';

// Bentuk satu alur pengguna dari PRD bagian 7.
export type UserFlow = {
  readonly id: 'A' | 'B' | 'C' | 'D';
  readonly title: string;
  readonly steps: readonly { readonly screen: ScreenCode; readonly note: string }[];
};

// Empat alur pengguna utama PRD bagian 7 sebagai urutan kode layar.
export const USER_FLOWS: readonly UserFlow[] = [
  {
    id: 'A',
    title: 'New player creates a room',
    steps: [
      { screen: 'N1', note: 'Loading screen while session restores' },
      { screen: '01', note: 'Sign in with Google' },
      { screen: 'W1', note: 'Three onboarding slides' },
      { screen: 'W2', note: 'Accept data rules' },
      { screen: '02', note: 'Home, tap Buat Room' },
      { screen: '03', note: 'Lobby, share code with Ajak Teman' },
      { screen: '04', note: 'Room Settings, choose mode' },
      { screen: 'W3', note: 'How to play for the chosen mode' },
      { screen: 'W4', note: 'Countdown after Mulai Game' },
      { screen: 'M1', note: 'Question round (M1 to M8 or S1 to S8)' },
      { screen: 'W5', note: 'Round result' },
      { screen: '05', note: 'Final result, Main Lagi or Balik ke Home' },
    ],
  },
  {
    id: 'B',
    title: 'Player joins by invite',
    steps: [
      { screen: '02', note: 'Open invite link or type the code on home' },
      { screen: '01', note: 'Login first if not signed in' },
      { screen: '03', note: 'Lobby, pick team, tap Ready, wait for host' },
    ],
  },
  {
    id: 'C',
    title: 'Player returns after connection loss',
    steps: [
      { screen: 'N4', note: 'Reconnecting banner, snapshot restores active round' },
      { screen: 'N8', note: 'Other players see away status with 30 second countdown' },
    ],
  },
  {
    id: 'D',
    title: 'Player manages own data',
    steps: [
      { screen: 'P1', note: 'Profile from home' },
      { screen: 'P3', note: 'App settings' },
      { screen: 'N10', note: 'Delete one drawing, or all drawings' },
      { screen: 'W8', note: 'Delete account' },
    ],
  },
];

// Peta transisi valid antarlayar disimpulkan dari tombol pada kanvas.
export const SCREEN_TRANSITIONS: Record<ScreenCode, readonly ScreenCode[]> = {
  A1: [],
  A2: [],
  '01': ['W1', 'W2', '02', '03', 'N2', 'N1'],
  '02': ['03', 'N12', '06', 'P1', 'W6'],
  '03': ['04', 'W3', 'W4', 'N5', '02', 'W7'],
  '04': ['03', 'N6', 'W3'],
  '05': ['03', '02'],
  '06': ['N9', 'N10', 'W9', '02'],
  M1: ['W5', 'N7', 'N4', 'W7', '05'],
  M2: ['W5', 'N4', 'N8', 'W7', '05'],
  M3: ['W5', 'N4', 'N8', 'W7', '05'],
  M4: ['W5', 'N4', 'N8', 'W7', '05'],
  M5A: ['M5B', 'N4', 'N8', 'W7'],
  M5B: ['M5A', '05', 'N8'],
  M6: ['W5', 'N4', 'N8', 'W7', '05'],
  M7A: ['M7B', 'N4', 'N8', 'W7'],
  M7B: ['M7A', '05'],
  M8: ['W5', 'N4', 'W7', '05'],
  P1: ['P2', 'P3', '06', 'W6', '01', '02'],
  P2: ['P1'],
  P3: ['N10', 'W8', '01', 'P1'],
  N1: ['01', '02', 'N3', 'N11'],
  N2: ['01'],
  N3: ['N1', '02'],
  N4: ['M1', '03', '02'],
  N5: ['03', '04'],
  N6: ['04', '03'],
  N7: ['W5'],
  N8: ['03', '02', '05'],
  N9: ['03'],
  N10: ['06', 'P3'],
  N11: ['N1', '02'],
  N12: ['02', '03'],
  W1: ['W2', '02'],
  W2: ['02', '01'],
  W3: ['04', '03'],
  W4: ['M1', 'M2', 'M3', 'M4', 'M5A', 'M6', 'M7A', 'M8', 'S1', 'S2', 'S3', 'S4', 'S5', 'S7', 'S8'],
  W5: ['M1', 'M2', 'M3', 'M4', 'M6', 'M8', '05', 'S1', 'S2', 'S3', 'S4', 'S7'],
  W6: ['P1', '02'],
  W7: ['02', 'M1'],
  W8: ['P3', '01'],
  W9: ['06'],
  S1: ['W5', 'N7', 'N4', 'W7', '05'],
  S2: ['W5', 'N4', 'N8', 'W7', '05'],
  S3: ['W5', 'N4', 'N8', 'W7', '05'],
  S4: ['W5', 'N4', 'N8', 'W7', '05'],
  S5: ['M5A', 'N4', 'N8', 'W7'],
  S6: ['S5', '05', 'N8'],
  S7: ['W5', 'N4', 'N8', 'W7', '05'],
  S8: ['M7B', 'N4', 'N8', 'W7'],
};

// Daftar layar tujuan yang valid dari satu layar. O(1)
export function nextScreens(code: ScreenCode): readonly ScreenCode[] {
  return SCREEN_TRANSITIONS[code];
}

// Periksa apakah transisi dua layar diizinkan. O(t)
export function canTransition(from: ScreenCode, to: ScreenCode): boolean {
  return SCREEN_TRANSITIONS[from].includes(to);
}

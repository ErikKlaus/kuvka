import { requirementIdsForScreen } from './requirements';
import type { Release, RequirementId } from './requirements';
import { groupOf } from './screenGroups';
import type { ScreenCode, ScreenGroup } from './screenGroups';

// Mode permainan dalam nilai enum Inggris.
export const GAME_MODE_IDS = [
  'SPEED_BATTLE',
  'SURVIVAL',
  'TAG_TEAM',
  'KNOW_YOUR_PARTNER',
  'HEART_TO_HEART',
  'THIS_OR_THAT',
  'DOODLE_DATE',
  'ARCADE_RUSH',
] as const;

// Tipe mode permainan.
export type GameMode = (typeof GAME_MODE_IDS)[number];

// Pose maskot Kuvi pada kanvas A2.
export const MASCOT_POSES = [
  'GREETING',
  'HAPPY',
  'THINKING',
  'SURPRISED_SOFT',
  'SLEEPING',
] as const;

// Tipe pose maskot.
export type MascotPose = (typeof MASCOT_POSES)[number];

// Keadaan layar yang harus didukung.
export const SCREEN_STATES = ['LOADING', 'EMPTY', 'ERROR', 'RECONNECTING'] as const;

// Tipe keadaan layar.
export type ScreenState = (typeof SCREEN_STATES)[number];

// Status implementasi layar.
export type ImplementationStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'DONE';

// Lebar kanvas layar aset dan layar ponsel dalam piksel.
export const ASSET_CANVAS_WIDTH = 1200;
export const PHONE_CANVAS_WIDTH = 390;
export const CANVAS_HEIGHT = 844;

// Bentuk satu entri katalog layar.
export type ScreenEntry = {
  readonly code: ScreenCode;
  readonly title: string;
  readonly group: ScreenGroup;
  readonly width: number;
  readonly height: number;
  readonly routeName: string;
  readonly mode: GameMode | null;
  readonly primaryAction: string | null;
  readonly usesMascot: boolean;
  readonly mascotPose: MascotPose | null;
  readonly isHero: boolean;
  readonly release: Release;
  readonly requirementIds: readonly RequirementId[];
  readonly states: readonly ScreenState[];
  readonly accessibilityNotes: string;
  readonly status: ImplementationStatus;
};

type ScreenSpec = {
  readonly title: string;
  readonly routeName: string;
  readonly release: Release;
  readonly accessibilityNotes: string;
  readonly mode?: GameMode;
  readonly primaryAction?: string;
  readonly mascotPose?: MascotPose;
  readonly isHero?: boolean;
  readonly states?: readonly ScreenState[];
};

const TIMED_QUESTION_NOTES =
  'Options are 48 dp targets labelled with letter and text; progress bar has a text timer; locked-in status uses text, not colour alone.';
const LONG_TEXT_NOTES =
  'Long question and options wrap without clipping at 360 dp and 1.3x font scale; options stay 48 dp tall.';
const DIALOG_NOTES =
  'Dialog traps focus; safe action is the primary button; announced with role alert.';
const ERROR_NOTES =
  'Message announced with role alert; mascot is decorative; retry button is 48 dp.';

// Bangun satu entri katalog; kelompok dan ukuran diturunkan dari kode. O(g)
function entry(code: ScreenCode, spec: ScreenSpec): ScreenEntry {
  const group = groupOf(code);
  return {
    code,
    title: spec.title,
    group,
    width: group === 'ASSET' ? ASSET_CANVAS_WIDTH : PHONE_CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    routeName: spec.routeName,
    mode: spec.mode ?? null,
    primaryAction: spec.primaryAction ?? null,
    usesMascot: spec.mascotPose !== undefined,
    mascotPose: spec.mascotPose ?? null,
    isHero: spec.isHero ?? false,
    release: spec.release,
    requirementIds: requirementIdsForScreen(code),
    states: spec.states ?? [],
    accessibilityNotes: spec.accessibilityNotes,
    status: 'NOT_STARTED',
  };
}

// Katalog seluruh layar kanvas Kuvka Mobile UI/UX v2 menurut kode.
export const SCREEN_CATALOG: Record<ScreenCode, ScreenEntry> = {
  A1: entry('A1', {
    title: 'A1 Brand kit',
    routeName: 'BrandKit',
    release: 'R1',
    accessibilityNotes:
      'Reference sheet only; text contrast follows WCAG 2.1 AA with plum on pink fills.',
  }),
  A2: entry('A2', {
    title: 'A2 Maskot dan shape buddies',
    routeName: 'MascotSheet',
    release: 'R1',
    mascotPose: 'HAPPY',
    accessibilityNotes:
      'Reference sheet only; every pose needs an accessibility label in Indonesian.',
  }),
  '01': entry('01', {
    title: '01 Login',
    routeName: 'Login',
    release: 'R1',
    primaryAction: 'Masuk dengan Google',
    mascotPose: 'GREETING',
    isHero: true,
    states: ['LOADING', 'ERROR'],
    accessibilityNotes:
      'Sign-in button is 56 dp with accessibility label; mascot has a label and is not focusable.',
  }),
  '02': entry('02', {
    title: '02 Beranda',
    routeName: 'Home',
    release: 'R1',
    primaryAction: 'Buat Room',
    states: ['LOADING', 'EMPTY', 'ERROR', 'RECONNECTING'],
    accessibilityNotes:
      'Code field has a label and error text announced as alert; history rows read as one item.',
  }),
  '03': entry('03', {
    title: '03 Lobi',
    routeName: 'Lobby',
    release: 'R1',
    primaryAction: 'Mulai Game',
    states: ['LOADING', 'ERROR', 'RECONNECTING'],
    accessibilityNotes:
      'Room code is selectable text; Host, Ready, BOT and team shown as text badges, not colour only.',
  }),
  '04': entry('04', {
    title: '04 Room Settings',
    routeName: 'RoomSettings',
    release: 'R1',
    primaryAction: 'Simpan',
    states: ['LOADING', 'ERROR'],
    accessibilityNotes:
      'Option chips expose selected state; sheet is dismissable; locked options carry a text reason.',
  }),
  '05': entry('05', {
    title: '05 Hasil Akhir',
    routeName: 'FinalResult',
    release: 'R1',
    primaryAction: 'Main Lagi',
    mascotPose: 'HAPPY',
    isHero: true,
    states: ['LOADING', 'ERROR', 'RECONNECTING'],
    accessibilityNotes:
      'Winner announced as status; ranks read as text; Main Lagi is visible only to the Host.',
  }),
  '06': entry('06', {
    title: '06 Gallery',
    routeName: 'Gallery',
    release: 'R4',
    primaryAction: 'Lihat gambar lainnya',
    states: ['LOADING', 'EMPTY', 'ERROR'],
    accessibilityNotes:
      'Each drawing pair has a text alternative with theme, date and reactions; list uses stable keys.',
  }),
  M1: entry('M1', {
    title: 'M1 Speed Battle',
    routeName: 'SpeedBattleQuestion',
    release: 'R1',
    mode: 'SPEED_BATTLE',
    primaryAction: 'Lihat hasil akhir',
    states: ['RECONNECTING'],
    accessibilityNotes: TIMED_QUESTION_NOTES,
  }),
  M2: entry('M2', {
    title: 'M2 Survival',
    routeName: 'SurvivalQuestion',
    release: 'R2',
    mode: 'SURVIVAL',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Lives shown as number plus icon; eliminated state uses text; answer feedback is neutral, not red.',
  }),
  M3: entry('M3', {
    title: 'M3 Tag Team',
    routeName: 'TagTeamQuestion',
    release: 'R2',
    mode: 'TAG_TEAM',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Options disabled with announced reason when it is not the player turn; turn label is text.',
  }),
  M4: entry('M4', {
    title: 'M4 Know Your Partner',
    routeName: 'KnowYourPartnerQuestion',
    release: 'R3',
    mode: 'KNOW_YOUR_PARTNER',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Guesser and subject roles stated in text; no answer is marked wrong visually.',
  }),
  M5A: entry('M5A', {
    title: 'M5 Heart to Heart: langkah 2',
    routeName: 'HeartToHeartGuess',
    release: 'R3',
    mode: 'HEART_TO_HEART',
    primaryAction: 'Kunci Tebakan',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Step counter read as text; locked step-1 answer announced; confirm button is 56 dp.',
  }),
  M5B: entry('M5B', {
    title: 'M5 Heart to Heart: hasil ronde',
    routeName: 'HeartToHeartRoundResult',
    release: 'R3',
    mode: 'HEART_TO_HEART',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Match status shown as text and icon; compatibility percentage has a text label.',
  }),
  M6: entry('M6', {
    title: 'M6 This or That',
    routeName: 'ThisOrThatQuestion',
    release: 'R3',
    mode: 'THIS_OR_THAT',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Two large choice cards labelled A and B; waiting status announced as status.',
  }),
  M7A: entry('M7A', {
    title: 'M7 Doodle Date: menggambar',
    routeName: 'DoodleDrawing',
    release: 'R4',
    mode: 'DOODLE_DATE',
    primaryAction: 'Done',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Theme read aloud; undo, clear and done are 48 dp; drawing is not screen-reader accessible, theme text is.',
  }),
  M7B: entry('M7B', {
    title: 'M7 Doodle Date: hasil ronde',
    routeName: 'DoodleRoundResult',
    release: 'R4',
    mode: 'DOODLE_DATE',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Both drawings have text alternatives; reaction buttons expose selected state.',
  }),
  M8: entry('M8', {
    title: 'M8 Arcade Rush',
    routeName: 'ArcadeRush',
    release: 'R4',
    mode: 'ARCADE_RUSH',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Score, combo and time exposed as live text; Lite Mode reduces particles; drag control has no alternative gesture yet.',
  }),
  P1: entry('P1', {
    title: 'P1 Profil',
    routeName: 'Profile',
    release: 'R5',
    primaryAction: 'Edit Profil',
    states: ['LOADING', 'ERROR'],
    accessibilityNotes:
      'Stats read as label plus value; avatar is decorative with initial as text.',
  }),
  P2: entry('P2', {
    title: 'P2 Edit Profil: nama terlalu panjang',
    routeName: 'EditProfile',
    release: 'R5',
    primaryAction: 'Simpan',
    states: ['ERROR'],
    accessibilityNotes:
      'Character counter and error announced as alert; save disabled state conveyed by text.',
  }),
  P3: entry('P3', {
    title: 'P3 Pengaturan aplikasi',
    routeName: 'AppSettings',
    release: 'R5',
    states: ['LOADING', 'ERROR'],
    accessibilityNotes:
      'Switches and segmented control expose state; destructive rows are separated and labelled.',
  }),
  N1: entry('N1', {
    title: 'N1 Server lagi bangun',
    routeName: 'ServerWaking',
    release: 'R1',
    mascotPose: 'THINKING',
    isHero: false,
    states: ['LOADING'],
    accessibilityNotes:
      'Loading bar has label "Sedang memuat"; text announced as status; no timeout focus trap.',
  }),
  N2: entry('N2', {
    title: 'N2 Login gagal',
    routeName: 'LoginFailed',
    release: 'R1',
    primaryAction: 'Coba Masuk Lagi',
    mascotPose: 'SURPRISED_SOFT',
    states: ['ERROR'],
    accessibilityNotes: ERROR_NOTES,
  }),
  N3: entry('N3', {
    title: 'N3 Luring',
    routeName: 'Offline',
    release: 'R1',
    primaryAction: 'Coba Lagi',
    mascotPose: 'SLEEPING',
    states: ['ERROR'],
    accessibilityNotes:
      'Offline announced as alert; screen closes itself when network returns and announces it.',
  }),
  N4: entry('N4', {
    title: 'N4 Koneksi terputus saat main',
    routeName: 'Reconnecting',
    release: 'R1',
    primaryAction: 'Keluar dari Room',
    states: ['RECONNECTING'],
    accessibilityNotes: 'Banner announced as alert; dimmed content is inert for screen readers.',
  }),
  N5: entry('N5', {
    title: 'N5 Lobi: belum bisa mulai',
    routeName: 'LobbyNotReady',
    release: 'R1',
    primaryAction: 'Mulai Game',
    states: ['ERROR'],
    accessibilityNotes:
      'Checklist lists each unmet condition as text; disabled start button exposes the reason.',
  }),
  N6: entry('N6', {
    title: 'N6 Room Settings: pilihan nggak bisa dipakai',
    routeName: 'RoomSettingsInvalid',
    release: 'R1',
    primaryAction: 'Simpan',
    states: ['ERROR'],
    accessibilityNotes:
      'Invalid options marked with text and icon, not red only; save disabled reason announced.',
  }),
  N7: entry('N7', {
    title: 'N7 Waktu habis tanpa jawaban',
    routeName: 'TimeUp',
    release: 'R1',
    mode: 'SPEED_BATTLE',
    accessibilityNotes: 'Time-up banner announced as status; correct answer marked with text.',
  }),
  N8: entry('N8', {
    title: 'N8 Pasangan away',
    routeName: 'PartnerAway',
    release: 'R1',
    primaryAction: 'Keluar dari Room',
    mascotPose: 'THINKING',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Countdown announced at intervals, not every second; message announced as status.',
  }),
  N9: entry('N9', {
    title: 'N9 Gallery kosong',
    routeName: 'GalleryEmpty',
    release: 'R4',
    primaryAction: 'Buat Room',
    mascotPose: 'SLEEPING',
    states: ['EMPTY'],
    accessibilityNotes: 'Empty state text read in order; mascot decorative.',
  }),
  N10: entry('N10', {
    title: 'N10 Konfirmasi hapus',
    routeName: 'ConfirmDelete',
    release: 'R4',
    primaryAction: 'Nggak Jadi',
    accessibilityNotes: DIALOG_NOTES,
  }),
  N11: entry('N11', {
    title: 'N11 Galat server',
    routeName: 'ServerError',
    release: 'R1',
    primaryAction: 'Coba Lagi',
    mascotPose: 'SURPRISED_SOFT',
    states: ['ERROR'],
    accessibilityNotes: ERROR_NOTES,
  }),
  N12: entry('N12', {
    title: 'N12 Gagal gabung room',
    routeName: 'JoinFailed',
    release: 'R1',
    primaryAction: 'Gabung Room',
    states: ['ERROR'],
    accessibilityNotes:
      'Error text under code field announced as alert; field border plus text conveys error.',
  }),
  W1: entry('W1', {
    title: 'W1 Onboarding',
    routeName: 'Onboarding',
    release: 'R1',
    primaryAction: 'Lanjut',
    accessibilityNotes:
      'Slides swipeable and button-navigable; skip control is 48 dp; page position announced.',
  }),
  W2: entry('W2', {
    title: 'W2 Persetujuan privasi',
    routeName: 'PrivacyConsent',
    release: 'R1',
    primaryAction: 'Setuju dan Lanjut',
    states: ['ERROR'],
    accessibilityNotes:
      'Checkbox is 48 dp with label; continue button disabled until checked, reason announced.',
  }),
  W3: entry('W3', {
    title: 'W3 Cara main per mode',
    routeName: 'HowToPlay',
    release: 'R1',
    primaryAction: 'Oke, Ngerti',
    accessibilityNotes:
      'Sheet steps are an ordered list; sheet dismissable; mode name is the heading.',
  }),
  W4: entry('W4', {
    title: 'W4 Hitung mundur',
    routeName: 'Countdown',
    release: 'R1',
    isHero: true,
    accessibilityNotes: 'Each number announced once as status; Lite Mode shows static numbers.',
  }),
  W5: entry('W5', {
    title: 'W5 Hasil ronde',
    routeName: 'RoundResult',
    release: 'R1',
    mode: 'SPEED_BATTLE',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Standings read in rank order with name, status, points; correctness shown by text and icon.',
  }),
  W6: entry('W6', {
    title: 'W6 Riwayat main',
    routeName: 'PlayHistory',
    release: 'R5',
    primaryAction: 'Lihat yang lebih lama',
    states: ['LOADING', 'EMPTY', 'ERROR'],
    accessibilityNotes:
      'Filter chips expose selected state; list uses FlatList with stable keys; rows read as one item.',
  }),
  W7: entry('W7', {
    title: 'W7 Keluar dari game',
    routeName: 'LeaveGame',
    release: 'R1',
    primaryAction: 'Lanjut Main',
    accessibilityNotes: DIALOG_NOTES,
  }),
  W8: entry('W8', {
    title: 'W8 Hapus akun',
    routeName: 'DeleteAccount',
    release: 'R5',
    primaryAction: 'Nggak Jadi',
    states: ['LOADING', 'ERROR'],
    accessibilityNotes:
      'Confirmation field labelled; delete button disabled until text matches, reason announced.',
  }),
  W9: entry('W9', {
    title: 'W9 Izin simpan gambar',
    routeName: 'SaveImagePermission',
    release: 'R5',
    primaryAction: 'Izinkan dan Simpan',
    states: ['ERROR'],
    accessibilityNotes:
      'Permission rationale read before buttons; success and denied results announced as status.',
  }),
  S1: entry('S1', {
    title: 'S1 Speed Battle: soal panjang',
    routeName: 'SpeedBattleLongQuestion',
    release: 'R2',
    mode: 'SPEED_BATTLE',
    states: ['RECONNECTING'],
    accessibilityNotes: LONG_TEXT_NOTES,
  }),
  S2: entry('S2', {
    title: 'S2 Survival: waktu baca',
    routeName: 'SurvivalReadingTime',
    release: 'R2',
    mode: 'SURVIVAL',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Reading countdown announced as status; options disabled with reason until reading ends. ' +
      LONG_TEXT_NOTES,
  }),
  S3: entry('S3', {
    title: 'S3 Tag Team: soal panjang',
    routeName: 'TagTeamLongQuestion',
    release: 'R2',
    mode: 'TAG_TEAM',
    primaryAction: 'Kunci Jawaban',
    states: ['RECONNECTING'],
    accessibilityNotes: LONG_TEXT_NOTES,
  }),
  S4: entry('S4', {
    title: 'S4 Know Your Partner: soal panjang',
    routeName: 'KnowYourPartnerLongQuestion',
    release: 'R3',
    mode: 'KNOW_YOUR_PARTNER',
    states: ['RECONNECTING'],
    accessibilityNotes: LONG_TEXT_NOTES,
  }),
  S5: entry('S5', {
    title: 'S5 Heart to Heart: soal panjang',
    routeName: 'HeartToHeartLongQuestion',
    release: 'R3',
    mode: 'HEART_TO_HEART',
    primaryAction: 'Kunci, Lanjut Nebak',
    states: ['RECONNECTING'],
    accessibilityNotes: LONG_TEXT_NOTES,
  }),
  S6: entry('S6', {
    title: 'S6 Heart to Heart: hasil jawaban panjang',
    routeName: 'HeartToHeartLongResult',
    release: 'R3',
    mode: 'HEART_TO_HEART',
    primaryAction: 'Tahan dulu',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Long answers wrap without clipping; pause button announces remaining hold time.',
  }),
  S7: entry('S7', {
    title: 'S7 This or That: pilihan panjang',
    routeName: 'ThisOrThatLongChoice',
    release: 'R3',
    mode: 'THIS_OR_THAT',
    states: ['RECONNECTING'],
    accessibilityNotes: LONG_TEXT_NOTES,
  }),
  S8: entry('S8', {
    title: 'S8 Doodle Date: tema adegan',
    routeName: 'DoodleSceneTheme',
    release: 'R4',
    mode: 'DOODLE_DATE',
    primaryAction: 'Done',
    states: ['RECONNECTING'],
    accessibilityNotes:
      'Scene theme wraps without clipping and is read aloud; drawing tools are 48 dp.',
  }),
};

// Ambil entri layar menurut kode. O(1)
export function getScreen(code: ScreenCode): ScreenEntry {
  return SCREEN_CATALOG[code];
}

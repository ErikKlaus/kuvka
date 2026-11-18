import { APP_SCHEME } from './appMeta.ts';

// Nama rute PascalCase yang dipakai di seluruh aplikasi.
export const ROUTE_NAMES = [
  'Login',
  'Onboarding',
  'PrivacyConsent',
  'Home',
  'Lobby',
  'RoomSettings',
  'HowToPlay',
  'Countdown',
  'Question',
  'RoundResult',
  'FinalResult',
  'DoodleCanvas',
  'ArcadeArena',
  'Gallery',
  'Profile',
  'EditProfile',
  'Settings',
  'History',
  'DeleteAccount',
  'LeaveGame',
  'SaveImagePermission',
  'Loading',
  'Offline',
  'ServerError',
] as const;

// Tipe nama rute.
export type RouteName = (typeof ROUTE_NAMES)[number];

// Pemetaan nama rute ke path expo-router berbasis berkas di src/app.
export const ROUTE_PATHS = {
  Login: '/login',
  Onboarding: '/onboarding',
  PrivacyConsent: '/privacy-consent',
  Home: '/',
  Lobby: '/lobby/[code]',
  RoomSettings: '/lobby/[code]/settings',
  HowToPlay: '/how-to-play',
  Countdown: '/game/[code]/countdown',
  Question: '/game/[code]/question',
  RoundResult: '/game/[code]/round-result',
  FinalResult: '/game/[code]/final-result',
  DoodleCanvas: '/game/[code]/doodle',
  ArcadeArena: '/game/[code]/arcade',
  Gallery: '/gallery',
  Profile: '/profile',
  EditProfile: '/profile/edit',
  Settings: '/settings',
  History: '/history',
  DeleteAccount: '/delete-account',
  LeaveGame: '/game/[code]/leave',
  SaveImagePermission: '/gallery/save-permission',
  Loading: '/loading',
  Offline: '/offline',
  ServerError: '/server-error',
} as const satisfies Record<RouteName, string>;

// Parameter rute yang membutuhkan kode room.
export interface RoomRouteParams {
  code: string;
}

// Parameter rute per nama rute, undefined berarti tanpa parameter.
export interface RouteParams {
  Login: undefined;
  Onboarding: undefined;
  PrivacyConsent: undefined;
  Home: undefined;
  Lobby: RoomRouteParams;
  RoomSettings: RoomRouteParams;
  HowToPlay: { mode?: string };
  Countdown: RoomRouteParams;
  Question: RoomRouteParams;
  RoundResult: RoomRouteParams;
  FinalResult: RoomRouteParams;
  DoodleCanvas: RoomRouteParams;
  ArcadeArena: RoomRouteParams;
  Gallery: undefined;
  Profile: undefined;
  EditProfile: undefined;
  Settings: undefined;
  History: undefined;
  DeleteAccount: undefined;
  LeaveGame: RoomRouteParams;
  SaveImagePermission: { drawingId: string };
  Loading: undefined;
  Offline: undefined;
  ServerError: { errorCode?: string };
}

// Rute yang dimuat malas karena memakai Skia.
export const LAZY_ROUTES = [
  'DoodleCanvas',
  'ArcadeArena',
  'Gallery',
] as const satisfies readonly RouteName[];

// Rute yang boleh dibuka tanpa sesi login.
export const PUBLIC_ROUTES = [
  'Login',
  'Loading',
  'Offline',
  'ServerError',
] as const satisfies readonly RouteName[];

// Rute permainan tempat tombol kembali Android membuka dialog keluar.
export const GAME_ROUTES = [
  'Countdown',
  'Question',
  'RoundResult',
  'DoodleCanvas',
  'ArcadeArena',
] as const satisfies readonly RouteName[];

// Path rute awal setelah sesi pulih.
export const INITIAL_ROUTE_PATH = ROUTE_PATHS.Home;

// Host tautan undangan, bagian setelah skema.
export const INVITE_LINK_HOST = 'r';

// Awalan tautan undangan tanpa kode.
export const INVITE_LINK_PREFIX = `${APP_SCHEME}://${INVITE_LINK_HOST}/`;

// Pola tautan undangan: skema, host r, lalu kode 6 karakter tanpa 0, O, 1, I.
export const INVITE_LINK_PATTERN = /^kuvka:\/\/r\/([A-HJ-NP-Z2-9]{6})$/;

// Susun tautan undangan dari kode room. O(1)
export function buildInviteLink(code: string): string {
  return `${INVITE_LINK_PREFIX}${code}`;
}

// Ambil kode room dari tautan undangan, null bila tautan tidak sah. O(1)
export function parseInviteLink(url: string): string | null {
  const match = INVITE_LINK_PATTERN.exec(url);
  return match?.[1] ?? null;
}

// Isi path dinamis dengan parameter rute. O(k) untuk k parameter.
export function resolveRoutePath(name: RouteName, params: Record<string, string> = {}): string {
  return Object.entries(params).reduce(
    (path, [key, value]) => path.replace(`[${key}]`, encodeURIComponent(value)),
    String(ROUTE_PATHS[name]),
  );
}

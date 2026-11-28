import { ROUTE_PATHS } from '@constants/app/routes';
import type { SessionStatus } from '@stores/useSessionStore';

export interface EntryRouteInput {
  readonly status: SessionStatus;
  readonly onboardingSeen: boolean;
  readonly privacyConsented: boolean;
  readonly pendingInviteCode?: string | null;
}

// Tentukan rute awal berdasarkan status sesi, onboarding, persetujuan privasi, dan tautan undangan. O(1)
export function resolveEntryRoute(input: EntryRouteInput): string {
  if (input.status === 'restoring') {
    return ROUTE_PATHS.Loading;
  }
  if (input.status === 'signedOut') {
    return ROUTE_PATHS.Login;
  }
  if (!input.onboardingSeen) {
    return ROUTE_PATHS.Onboarding;
  }
  if (!input.privacyConsented) {
    return ROUTE_PATHS.PrivacyConsent;
  }
  if (input.pendingInviteCode) {
    return `/lobby/${encodeURIComponent(input.pendingInviteCode)}`;
  }
  return ROUTE_PATHS.Home;
}

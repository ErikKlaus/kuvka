import { ROUTE_PATHS } from '@constants/app/routes';
import { resolveEntryRoute } from './resolveEntryRoute';

describe('resolveEntryRoute', () => {
  it('returns Loading while restoring, Login when signed out, and Home when signed in and consented', () => {
    expect(
      resolveEntryRoute({ status: 'restoring', onboardingSeen: false, privacyConsented: false }),
    ).toBe(ROUTE_PATHS.Loading);

    expect(
      resolveEntryRoute({ status: 'signedOut', onboardingSeen: false, privacyConsented: false }),
    ).toBe(ROUTE_PATHS.Login);

    expect(
      resolveEntryRoute({ status: 'signedIn', onboardingSeen: false, privacyConsented: false }),
    ).toBe(ROUTE_PATHS.Onboarding);

    expect(
      resolveEntryRoute({ status: 'signedIn', onboardingSeen: true, privacyConsented: false }),
    ).toBe(ROUTE_PATHS.PrivacyConsent);

    expect(
      resolveEntryRoute({ status: 'signedIn', onboardingSeen: true, privacyConsented: true }),
    ).toBe(ROUTE_PATHS.Home);

    expect(
      resolveEntryRoute({
        status: 'signedIn',
        onboardingSeen: true,
        privacyConsented: true,
        pendingInviteCode: 'ABC234',
      }),
    ).toBe('/lobby/ABC234');
  });
});

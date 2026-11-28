import AsyncStorage from '@react-native-async-storage/async-storage';

import { useSessionStore } from './useSessionStore';

describe('useSessionStore', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useSessionStore.setState({
      status: 'restoring',
      session: null,
      onboardingSeen: false,
      privacyConsented: false,
      pendingInviteCode: null,
    });
  });

  it('restores a stored session on start', async () => {
    await useSessionStore
      .getState()
      .restore(async () => ({ userId: 'u1', displayName: 'Dimas', avatarColor: 'periwinkle' }));

    expect(useSessionStore.getState().status).toBe('signedIn');
    expect(useSessionStore.getState().session?.displayName).toBe('Dimas');
  });

  it('stores pendingInvite when signed out and consumes it after login', () => {
    useSessionStore.getState().setPendingInviteCode('ABC234');
    expect(useSessionStore.getState().pendingInviteCode).toBe('ABC234');

    useSessionStore.getState().signIn({ userId: 'u1', displayName: 'Dimas', avatarColor: 'pink' });
    const consumed = useSessionStore.getState().consumePendingInviteCode();
    expect(consumed).toBe('ABC234');
    expect(useSessionStore.getState().pendingInviteCode).toBeNull();
  });
});

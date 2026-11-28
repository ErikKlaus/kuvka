import NetInfo from '@react-native-community/netinfo';
import { act, renderHook } from '@testing-library/react-native';

import { useNetworkStatus } from './useNetworkStatus';

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(),
}));

describe('useNetworkStatus', () => {
  it('reports offline then online', async () => {
    let listener: ((state: { isConnected: boolean; isInternetReachable: boolean }) => void) | null =
      null;
    (NetInfo.addEventListener as jest.Mock).mockImplementation((cb) => {
      listener = cb;
      return jest.fn();
    });

    const { result } = await renderHook(() => useNetworkStatus());
    expect(result.current).toBe(true);

    await act(async () => {
      listener?.({ isConnected: false, isInternetReachable: false });
    });
    expect(result.current).toBe(false);

    await act(async () => {
      listener?.({ isConnected: true, isInternetReachable: true });
    });
    expect(result.current).toBe(true);
  });
});

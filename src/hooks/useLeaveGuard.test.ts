import { act, renderHook } from '@testing-library/react-native';
import { BackHandler, Platform } from 'react-native';

import { useLeaveGuard } from './useLeaveGuard';

type BeforeRemoveListener = (e: {
  preventDefault: () => void;
  data?: { action?: { type?: string } };
}) => void;

const mockUseNavigation = jest.fn();

jest.mock('expo-router', () => ({
  useNavigation: () => mockUseNavigation(),
}));

describe('useLeaveGuard', () => {
  beforeEach(() => {
    mockUseNavigation.mockReset();
    mockUseNavigation.mockImplementation(() => {
      throw new Error('Outside NavigationContainer');
    });
  });

  it('opens the dialog on hardware back press', async () => {
    const callbacks: (() => boolean | null | undefined)[] = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, cb) => {
      callbacks.push(cb as () => boolean | null | undefined);
      return { remove: jest.fn() };
    });

    const { result } = await renderHook(() => useLeaveGuard(true));
    expect(result.current.isDialogOpen).toBe(false);

    await act(async () => {
      callbacks[0]?.();
    });
    expect(result.current.isDialogOpen).toBe(true);

    await act(async () => {
      result.current.closeDialog();
    });
    expect(result.current.isDialogOpen).toBe(false);

    spy.mockRestore();
  });

  it('intercepts navigation beforeRemove for back actions and allows REPLACE or confirmed leave', async () => {
    let listener: BeforeRemoveListener | null = null;
    const unsubscribe = jest.fn();
    mockUseNavigation.mockReturnValue({
      addListener: jest.fn((event: string, cb: BeforeRemoveListener) => {
        if (event === 'beforeRemove') listener = cb;
        return unsubscribe;
      }),
    });

    const { result, unmount } = await renderHook(() => useLeaveGuard(true));

    const replacePrevent = jest.fn();
    await act(async () => {
      listener?.({ preventDefault: replacePrevent, data: { action: { type: 'REPLACE' } } });
    });
    expect(replacePrevent).not.toHaveBeenCalled();
    expect(result.current.isDialogOpen).toBe(false);

    const backPrevent = jest.fn();
    await act(async () => {
      listener?.({ preventDefault: backPrevent, data: { action: { type: 'GO_BACK' } } });
    });
    expect(backPrevent).toHaveBeenCalledTimes(1);
    expect(result.current.isDialogOpen).toBe(true);

    const onConfirmed = jest.fn();
    await act(async () => {
      result.current.confirmLeave(onConfirmed);
    });
    expect(result.current.isDialogOpen).toBe(false);
    expect(onConfirmed).toHaveBeenCalledTimes(1);

    const afterConfirmPrevent = jest.fn();
    await act(async () => {
      listener?.({ preventDefault: afterConfirmPrevent, data: { action: { type: 'GO_BACK' } } });
    });
    expect(afterConfirmPrevent).not.toHaveBeenCalled();

    await unmount();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('intercepts web popstate and re-pushes guard state until confirmed', async () => {
    const originalOs = Platform.OS;
    Object.defineProperty(Platform, 'OS', { value: 'web', configurable: true });

    const listeners: (() => void)[] = [];
    const pushState = jest.fn();
    const addEventListener = jest.fn((event: string, cb: () => void) => {
      if (event === 'popstate') listeners.push(cb);
    });
    const removeEventListener = jest.fn();
    const originalWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', {
      value: {
        history: { pushState },
        location: { href: 'http://localhost/lobby/ABC234' },
        addEventListener,
        removeEventListener,
      },
      configurable: true,
    });

    try {
      const { result, unmount } = await renderHook(() => useLeaveGuard(true));
      expect(pushState).toHaveBeenCalledTimes(1);

      await act(async () => {
        listeners[0]?.();
      });
      expect(result.current.isDialogOpen).toBe(true);
      expect(pushState).toHaveBeenCalledTimes(2);

      const onConfirmed = jest.fn();
      await act(async () => {
        result.current.confirmLeave(onConfirmed);
      });
      expect(onConfirmed).toHaveBeenCalledTimes(1);

      await act(async () => {
        listeners[0]?.();
      });
      expect(result.current.isDialogOpen).toBe(false);
      expect(pushState).toHaveBeenCalledTimes(2);

      await unmount();
      expect(removeEventListener).toHaveBeenCalledWith('popstate', expect.any(Function));
    } finally {
      Object.defineProperty(Platform, 'OS', { value: originalOs, configurable: true });
      Object.defineProperty(globalThis, 'window', { value: originalWindow, configurable: true });
    }
  });
});

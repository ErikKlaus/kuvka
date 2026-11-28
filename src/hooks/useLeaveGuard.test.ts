import { act, renderHook } from '@testing-library/react-native';
import { BackHandler } from 'react-native';

import { useLeaveGuard } from './useLeaveGuard';

describe('useLeaveGuard', () => {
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
});

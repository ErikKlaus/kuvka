import { render, screen } from '@testing-library/react-native';
import { BackHandler, Text } from 'react-native';

import { BottomSheet } from './BottomSheet';

describe('BottomSheet', () => {
  it('closes on back press', async () => {
    const callbacks: (() => boolean | null | undefined)[] = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_event, cb) => {
      callbacks.push(cb as () => boolean | null | undefined);
      return { remove: jest.fn() };
    });

    const onClose = jest.fn();
    await render(
      <BottomSheet visible title="Room Settings" onClose={onClose}>
        <Text>Isi lembar</Text>
      </BottomSheet>,
    );

    expect(screen.getByText('Room Settings')).toBeTruthy();
    expect(callbacks.length).toBeGreaterThan(0);
    callbacks[0]?.();
    expect(onClose).toHaveBeenCalledTimes(1);

    spy.mockRestore();
  });
});

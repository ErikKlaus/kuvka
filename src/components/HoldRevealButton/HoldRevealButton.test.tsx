import { fireEvent, render } from '@testing-library/react-native';

import { HoldRevealButton } from './HoldRevealButton';

describe('HoldRevealButton', () => {
  it('menampilkan Tahan dulu sebelum ditekan dan sisa detik setelah ditahan', async () => {
    const onHold = jest.fn();
    const { getByText, rerender } = await render(
      <HoldRevealButton isHeld={false} onHold={onHold} />,
    );

    await fireEvent.press(getByText('Tahan dulu'));
    expect(onHold).toHaveBeenCalledTimes(1);

    await rerender(<HoldRevealButton isHeld remainingSeconds={22} onHold={onHold} />);
    expect(getByText('Tahan dulu (22)')).toBeTruthy();
  });
});

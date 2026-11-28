import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('renders text from copy', async () => {
    await render(<HomeScreen />);
    expect(screen.getByText(COPY.brand.name)).toBeTruthy();
    expect(screen.getByText(COPY.brand.slogan)).toBeTruthy();
  });

  it('disables join for an invalid code and shows mapped join error (N12)', async () => {
    const onJoin = jest.fn();
    await render(<HomeScreen onJoinRoom={onJoin} joinError={COPY.errorCodeToCopy.ROOM_FULL} />);

    expect(screen.getByText(COPY.errorCodeToCopy.ROOM_FULL)).toBeTruthy();

    await fireEvent.changeText(screen.getByTestId('home-code-input'), 'AB0');
    await fireEvent.press(screen.getByTestId('home-join-room-btn'));
    expect(onJoin).not.toHaveBeenCalled();

    await fireEvent.changeText(screen.getByTestId('home-code-input'), 'ABC234');
    await fireEvent.press(screen.getByTestId('home-join-room-btn'));
    expect(onJoin).toHaveBeenCalledWith('ABC234');
  });
});

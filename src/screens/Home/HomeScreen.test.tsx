import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('renders text from copy and lets user quick-create room from featured mode pills', async () => {
    const onCreateRoom = jest.fn();
    await render(<HomeScreen displayName="Sari" onCreateRoom={onCreateRoom} />);
    expect(screen.getByText(COPY.brand.name)).toBeTruthy();
    expect(screen.getByTestId('home-avatar-badge')).toBeTruthy();
    expect(screen.getByTestId('home-mode-showcase')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('home-mode-pill-SPEED_BATTLE'));
    expect(onCreateRoom).toHaveBeenCalledWith('SPEED_BATTLE');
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

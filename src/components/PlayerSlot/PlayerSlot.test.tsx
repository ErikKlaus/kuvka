import { fireEvent, render, screen } from '@testing-library/react-native';

import { PlayerSlot } from './PlayerSlot';

describe('PlayerSlot', () => {
  it('renders initials from display name', async () => {
    await render(<PlayerSlot displayName="Sari Putri" isHost isReady team="A" />);

    expect(screen.getByText('SP')).toBeTruthy();
    expect(screen.getByText('Sari Putri')).toBeTruthy();
    expect(screen.getByText('Host')).toBeTruthy();
    expect(screen.getByText('Ready')).toBeTruthy();
  });

  it('renders empty slot with add action', async () => {
    const onAddPress = jest.fn();
    await render(<PlayerSlot onAddPress={onAddPress} />);

    fireEvent.press(screen.getByTestId('player-slot-empty'));
    expect(onAddPress).toHaveBeenCalledTimes(1);
  });
});

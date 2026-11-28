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

    expect(screen.getByTestId('icon-plus', { includeHiddenElements: true })).toBeTruthy();
    fireEvent.press(screen.getByTestId('player-slot-empty'));
    expect(onAddPress).toHaveBeenCalledTimes(1);
  });

  it('hides Tambah Bot and shows heartOutline waiting state when onAddPress is omitted', async () => {
    await render(<PlayerSlot />);

    expect(screen.queryByText('Tambah Bot')).toBeNull();
    expect(screen.queryByTestId('icon-plus', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByTestId('icon-heartOutline', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByText('Menunggu teman...')).toBeTruthy();
  });
});

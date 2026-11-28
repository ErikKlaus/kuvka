import { fireEvent, render, screen } from '@testing-library/react-native';

import { ModeCard } from './ModeCard';

describe('ModeCard', () => {
  it('shows player requirement label', async () => {
    const onPress = jest.fn();
    await render(<ModeCard mode="TAG_TEAM" onPress={onPress} />);

    expect(screen.getByText('Tag Team')).toBeTruthy();
    expect(screen.getByTestId('mode-req-TAG_TEAM').props.children).toBe('4 pemain');

    fireEvent.press(screen.getByTestId('mode-card-TAG_TEAM'));
    expect(onPress).toHaveBeenCalledWith('TAG_TEAM');
  });
});

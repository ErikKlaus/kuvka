import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { ThisOrThatCard } from './ThisOrThatCard';

describe('ThisOrThatCard', () => {
  it('renders two cards with or chip', async () => {
    const onSelect = jest.fn();
    await render(
      <ThisOrThatCard
        first={{ id: '1', title: 'Pantai' }}
        second={{ id: '2', title: 'Gunung' }}
        onSelect={onSelect}
      />,
    );

    expect(screen.getByTestId('this-or-that-first')).toBeTruthy();
    expect(screen.getByTestId('this-or-that-second')).toBeTruthy();
    expect(screen.getByTestId('this-or-that-or-chip')).toBeTruthy();
    expect(screen.getByText(COPY.modes.thisOrThat.or)).toBeTruthy();

    fireEvent.press(screen.getByTestId('this-or-that-second'));
    expect(onSelect).toHaveBeenCalledWith('2');
  });
});

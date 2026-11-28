import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from './Button';

describe('Button', () => {
  it('ignores second press while loading', async () => {
    const onPress = jest.fn();
    await render(<Button label="Buat Room" onPress={onPress} loading testID="primary-btn" />);

    const btn = screen.getByTestId('primary-btn');
    await fireEvent.press(btn);
    await fireEvent.press(btn);
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByTestId('loading-dots')).toBeTruthy();
  });

  it('calls onPress in default state and renders secondary and heroLight variants', async () => {
    const onPress = jest.fn();
    const { rerender } = await render(<Button label="Buat Room" onPress={onPress} testID="btn" />);

    await fireEvent.press(screen.getByTestId('btn'));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('btn-shadow')).toBeTruthy();

    await rerender(
      <Button label="Gabung Room" onPress={onPress} variant="secondary" testID="btn" />,
    );
    expect(screen.getByText('Gabung Room')).toBeTruthy();

    await rerender(<Button label="Lewati" onPress={onPress} variant="heroLight" testID="btn" />);
    expect(screen.getByText('Lewati')).toBeTruthy();
  });
});

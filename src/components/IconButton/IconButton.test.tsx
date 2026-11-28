import { fireEvent, render, screen } from '@testing-library/react-native';

import { IconButton } from './IconButton';
import { TextButton } from '@components/TextButton/TextButton';

describe('IconButton and TextButton', () => {
  it('requires an accessibility label', async () => {
    const onPress = jest.fn();
    await render(
      <>
        <IconButton icon="back" onPress={onPress} accessibilityLabel="Kembali" testID="icon-btn" />
        <TextButton
          label="Lewati"
          onPress={onPress}
          accessibilityLabel="Lewati"
          testID="text-btn"
        />
      </>,
    );

    const iconBtn = screen.getByTestId('icon-btn');
    const textBtn = screen.getByTestId('text-btn');

    expect(iconBtn.props.accessibilityRole).toBe('button');
    expect(iconBtn.props.accessibilityLabel).toBe('Kembali');
    expect(textBtn.props.accessibilityRole).toBe('button');
    expect(textBtn.props.accessibilityLabel).toBe('Lewati');

    fireEvent.press(iconBtn);
    fireEvent.press(textBtn);
    expect(onPress).toHaveBeenCalledTimes(2);
  });
});

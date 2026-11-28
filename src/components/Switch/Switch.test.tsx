import { fireEvent, render, screen } from '@testing-library/react-native';

import { Switch } from './Switch';

describe('Switch', () => {
  it('toggles on press', async () => {
    const onValueChange = jest.fn();
    await render(
      <Switch value={false} onValueChange={onValueChange} accessibilityLabel="Lock Room" />,
    );

    const toggle = screen.getByTestId('kuvka-switch');
    expect(toggle.props.accessibilityRole).toBe('switch');
    expect(toggle.props.accessibilityState).toEqual({ checked: false, disabled: false });

    fireEvent.press(toggle);
    expect(onValueChange).toHaveBeenCalledWith(true);
  });
});

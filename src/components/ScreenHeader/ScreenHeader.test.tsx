import { fireEvent, render, screen } from '@testing-library/react-native';

import { ScreenHeader } from './ScreenHeader';

describe('ScreenHeader', () => {
  it('renders title with back and menu actions', async () => {
    const onBack = jest.fn();
    const onMenu = jest.fn();
    await render(<ScreenHeader title="Profil" onBack={onBack} onMenu={onMenu} />);

    expect(screen.getByText('Profil')).toBeTruthy();
    fireEvent.press(screen.getByTestId('screen-header-back'));
    fireEvent.press(screen.getByTestId('screen-header-menu'));
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onMenu).toHaveBeenCalledTimes(1);
  });
});

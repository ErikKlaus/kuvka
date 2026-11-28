import { fireEvent, render, screen } from '@testing-library/react-native';

import { ProfileScreen } from './ProfileScreen';

describe('ProfileScreen', () => {
  it('renders user identity, settings toggles, and asks confirmation before sign out', async () => {
    const onSignOut = jest.fn();
    const onOpenSettings = jest.fn();
    const onChangeMascotMotion = jest.fn();

    await render(
      <ProfileScreen
        displayName="Sari Putri"
        liteMode="AUTO"
        mascotMotion="ON"
        onChangeLiteMode={jest.fn()}
        onChangeMascotMotion={onChangeMascotMotion}
        onOpenSettings={onOpenSettings}
        onOpenHistory={jest.fn()}
        onSignOut={onSignOut}
        onBack={jest.fn()}
      />,
    );

    expect(screen.getByTestId('profile-display-name').props.children).toBe('Sari Putri');
    expect(screen.getByText('SP')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('profile-settings-btn'));
    expect(onOpenSettings).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByTestId('profile-signout-btn'));
    expect(screen.getByTestId('profile-signout-dialog')).toBeTruthy();
    expect(onSignOut).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('confirm-destructive-btn'));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});

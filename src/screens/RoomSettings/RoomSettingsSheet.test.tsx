import { fireEvent, render, screen } from '@testing-library/react-native';

import { defaultSettingsFor } from '@game/roomSettings';
import { RoomSettingsSheet } from './RoomSettingsSheet';

describe('RoomSettingsSheet', () => {
  jest.setTimeout(30000);

  it('hides inapplicable settings, locks modes that do not fit player count, and is read-only for non-host', async () => {
    const onSave = jest.fn();
    const { rerender } = await render(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('SPEED_BATTLE')}
        playerCount={3}
        isHost
        onSave={onSave}
        onClose={jest.fn()}
      />,
    );

    expect(screen.queryByTestId('settings-lives')).toBeNull();
    expect(screen.getByTestId('mode-card-TAG_TEAM').props.accessibilityState.disabled).toBe(true);
    expect(screen.getByTestId('mode-card-HEART_TO_HEART').props.accessibilityState.disabled).toBe(
      true,
    );

    await fireEvent.press(screen.getByTestId('settings-save-btn'));
    expect(onSave).toHaveBeenCalledTimes(1);

    await rerender(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('SPEED_BATTLE')}
        playerCount={3}
        isHost={false}
        onSave={onSave}
        onClose={jest.fn()}
      />,
    );
    expect(screen.getByTestId('settings-readonly-hint')).toBeTruthy();
    expect(screen.queryByTestId('settings-save-btn')).toBeNull();
  });

  it('supports selecting multiple modes as a playlist and saves modeQueue in order', async () => {
    const onSave = jest.fn();
    await render(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('SPEED_BATTLE')}
        playerCount={2}
        isHost
        onSave={onSave}
        onClose={jest.fn()}
      />,
    );

    await fireEvent.press(screen.getByTestId('mode-card-KNOW_YOUR_PARTNER'));
    expect(screen.getByTestId('settings-playlist-summary')).toBeTruthy();
    expect(screen.getByTestId('mode-order-SPEED_BATTLE')).toBeTruthy();
    expect(screen.getByTestId('mode-order-KNOW_YOUR_PARTNER')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('settings-save-btn'));
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: 'SPEED_BATTLE',
        modeQueue: ['KNOW_YOUR_PARTNER'],
      }),
    );
  });

  it('lets host pick a category, resets category to null on primary mode change, and hides category for Arcade Rush', async () => {
    const onSave = jest.fn();
    const { rerender } = await render(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('SPEED_BATTLE')}
        playerCount={2}
        isHost
        onSave={onSave}
        onClose={jest.fn()}
      />,
    );

    expect(screen.getByTestId('settings-category')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('settings-category-option-guess-the-country'));
    await fireEvent.press(screen.getByTestId('settings-save-btn'));
    expect(onSave).toHaveBeenLastCalledWith(
      expect.objectContaining({
        mode: 'SPEED_BATTLE',
        category: 'guess-the-country',
      }),
    );

    await fireEvent.press(screen.getByTestId('mode-card-KNOW_YOUR_PARTNER'));
    await fireEvent.press(screen.getByTestId('mode-card-SPEED_BATTLE'));
    expect(screen.getByTestId('settings-category-option-relationship')).toBeTruthy();
    expect(screen.getByTestId('settings-category-option-partners-family')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('settings-save-btn'));
    expect(onSave).toHaveBeenLastCalledWith(
      expect.objectContaining({
        mode: 'KNOW_YOUR_PARTNER',
        category: null,
      }),
    );

    await rerender(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('ARCADE_RUSH')}
        playerCount={2}
        isHost
        onSave={onSave}
        onClose={jest.fn()}
      />,
    );
    await fireEvent.press(screen.getByTestId('mode-card-ARCADE_RUSH'));
    await fireEvent.press(screen.getByTestId('mode-card-KNOW_YOUR_PARTNER'));
    expect(screen.queryByTestId('settings-category')).toBeNull();
  });

  it('hides Answer Time picker and shows calm untimed notice for KNOW_YOUR_PARTNER and HEART_TO_HEART', async () => {
    const { rerender } = await render(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('KNOW_YOUR_PARTNER')}
        playerCount={2}
        isHost
        onSave={jest.fn()}
        onClose={jest.fn()}
      />,
    );

    expect(screen.queryByTestId('settings-answer-time')).toBeNull();
    expect(screen.getByTestId('settings-untimed-notice')).toBeTruthy();
    expect(
      screen.getByText('Mode santai tanpa timer — jawab & tebak tanpa buru-buru'),
    ).toBeTruthy();

    await rerender(
      <RoomSettingsSheet
        visible
        initialSettings={defaultSettingsFor('HEART_TO_HEART')}
        playerCount={2}
        isHost
        onSave={jest.fn()}
        onClose={jest.fn()}
      />,
    );
    await fireEvent.press(screen.getByTestId('mode-card-HEART_TO_HEART'));
    await fireEvent.press(screen.getByTestId('mode-card-KNOW_YOUR_PARTNER'));

    expect(screen.queryByTestId('settings-answer-time')).toBeNull();
    expect(screen.getByTestId('settings-untimed-notice')).toBeTruthy();
  });
});

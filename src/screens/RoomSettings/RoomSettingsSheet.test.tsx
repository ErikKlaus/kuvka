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
});

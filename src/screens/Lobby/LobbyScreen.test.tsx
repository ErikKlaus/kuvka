import { fireEvent, render, screen } from '@testing-library/react-native';
import { Share } from 'react-native';

import { COPY } from '@copy/copy';
import { defaultSettingsFor } from '@game/roomSettings';
import type { RoomSnapshot } from '@services/roomService';
import { LobbyScreen } from './LobbyScreen';

const BASE_ROOM: RoomSnapshot = {
  roomId: 'r1',
  code: 'ABC234',
  hostId: 'u1',
  status: 'LOBBY',
  roundNo: 0,
  settings: defaultSettingsFor('SPEED_BATTLE'),
  players: [
    {
      id: 'p1',
      userId: 'u1',
      displayName: 'Sari',
      avatarColor: 'pink',
      isBot: false,
      team: 'A',
      score: 0,
      lives: 3,
      isReady: true,
      lastSeenAtMs: Date.now(),
    },
    {
      id: 'p2',
      userId: 'u2',
      displayName: 'Dimas',
      avatarColor: 'periwinkle',
      isBot: false,
      team: 'A',
      score: 0,
      lives: 3,
      isReady: false,
      lastSeenAtMs: Date.now(),
    },
  ],
  availableQuestions: 20,
};

describe('LobbyScreen', () => {
  it('renders four slots, host sees Mulai Game, and lists unmet reasons when blocked', async () => {
    await render(<LobbyScreen room={BASE_ROOM} currentUserId="u1" />);

    expect(screen.getByTestId('lobby-slot-0')).toBeTruthy();
    expect(screen.getByTestId('lobby-slot-1')).toBeTruthy();
    expect(screen.getByTestId('lobby-slot-2-empty')).toBeTruthy();
    expect(screen.getByTestId('lobby-slot-3-empty')).toBeTruthy();
    expect(screen.getByTestId('lobby-start-btn')).toBeTruthy();
    expect(screen.getByTestId('lobby-checklist')).toBeTruthy();
    expect(screen.getByText(COPY.lobbyBlocked.title)).toBeTruthy();
  });

  it('hides host actions from guests and shares kuvka://r/{code}', async () => {
    const shareSpy = jest
      .spyOn(Share, 'share')
      .mockResolvedValue({ action: 'sharedAction', activityType: undefined });
    await render(
      <LobbyScreen
        room={{
          ...BASE_ROOM,
          settings: {
            ...defaultSettingsFor('HEART_TO_HEART'),
            questionStyle: 'STUDY_CASE',
            answerTime: 30,
          },
        }}
        currentUserId="u2"
        botRemovedNotice
      />,
    );

    expect(screen.queryByTestId('lobby-start-btn')).toBeNull();
    expect(screen.getByTestId('lobby-ready-btn')).toBeTruthy();
    expect(screen.getByTestId('lobby-bot-removed-banner')).toBeTruthy();
    expect(screen.getByTestId('lobby-serious-banner')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('lobby-invite-btn'));
    expect(shareSpy).toHaveBeenCalledWith({ message: 'kuvka://r/ABC234' });
    shareSpy.mockRestore();
  });

  it('hides Tambah Bot on non-bot modes and displays playlist banner when modeQueue is set', async () => {
    const onAddBot = jest.fn();
    await render(
      <LobbyScreen
        room={{
          ...BASE_ROOM,
          settings: {
            ...defaultSettingsFor('KNOW_YOUR_PARTNER'),
            modeQueue: ['THIS_OR_THAT'],
          },
        }}
        currentUserId="u1"
        onAddBot={onAddBot}
      />,
    );

    expect(screen.getByTestId('lobby-playlist-banner')).toBeTruthy();
    expect(screen.queryByText(COPY.lobby.buttons.addBot)).toBeNull();
    expect(screen.queryByTestId('icon-plus', { includeHiddenElements: true })).toBeNull();
    expect(screen.getAllByTestId('icon-heartOutline', { includeHiddenElements: true }).length).toBe(
      2,
    );
  });

  it('asks for confirmation before leaving room when back is pressed', async () => {
    const onBack = jest.fn();
    await render(<LobbyScreen room={BASE_ROOM} currentUserId="u1" onBack={onBack} />);

    await fireEvent.press(screen.getByTestId('screen-header-back'));
    expect(screen.getByTestId('lobby-leave-dialog')).toBeTruthy();
    expect(onBack).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('confirm-destructive-btn'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('lets host pick modes directly inside the Lobby without opening RoomSettings', async () => {
    const onToggleMode = jest.fn();
    await render(<LobbyScreen room={BASE_ROOM} currentUserId="u1" onToggleMode={onToggleMode} />);

    expect(screen.getByTestId('lobby-mode-picker')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('mode-card-SURVIVAL'));
    expect(onToggleMode).toHaveBeenCalledWith('SURVIVAL');
  });

  it('allows host to remove bots immediately and confirms before kicking a human player', async () => {
    const onRemovePlayer = jest.fn();
    await render(
      <LobbyScreen
        room={{
          ...BASE_ROOM,
          players: [
            ...BASE_ROOM.players,
            {
              id: 'bot-1',
              userId: null,
              displayName: 'Mochi',
              avatarColor: 'butter',
              isBot: true,
              team: null,
              score: 0,
              lives: 3,
              isReady: true,
              lastSeenAtMs: Date.now(),
            },
          ],
        }}
        currentUserId="u1"
        onRemovePlayer={onRemovePlayer}
      />,
    );

    expect(screen.queryByTestId('lobby-slot-0-remove')).toBeNull();
    await fireEvent.press(screen.getByTestId('lobby-slot-2-remove'));
    expect(onRemovePlayer).toHaveBeenCalledWith(expect.objectContaining({ id: 'bot-1' }));

    await fireEvent.press(screen.getByTestId('lobby-slot-1-remove'));
    expect(screen.getByTestId('lobby-kick-dialog')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('confirm-destructive-btn'));
    expect(onRemovePlayer).toHaveBeenCalledWith(expect.objectContaining({ id: 'p2' }));
  });
});

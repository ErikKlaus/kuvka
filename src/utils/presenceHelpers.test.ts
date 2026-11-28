import { defaultSettingsFor } from '@game/roomSettings';
import type { RoomSnapshot } from '@services/roomService';
import { isPlayerAway, shouldEndForDisconnect, wasKickedFromRoom } from './presenceHelpers';

describe('presenceHelpers', () => {
  it('menandai pemain manusia sebagai away jika tidak terlihat > 25 detik dan tidak untuk bot', () => {
    expect(isPlayerAway({ isBot: false, lastSeenAtMs: 100_000 }, 126_000)).toBe(true);
    expect(isPlayerAway({ isBot: false, lastSeenAtMs: 100_000 }, 110_000)).toBe(false);
    expect(isPlayerAway({ isBot: true, lastSeenAtMs: 0 }, 999_999)).toBe(false);
  });

  it('mendeteksi pemain yang di-kick dari snapshot room', () => {
    const room: RoomSnapshot = {
      roomId: 'r1',
      code: 'ABC234',
      hostId: 'u1',
      status: 'LOBBY',
      roundNo: 0,
      settings: defaultSettingsFor('SPEED_BATTLE'),
      availableQuestions: 20,
      players: [
        {
          id: 'p1',
          userId: 'u1',
          displayName: 'Host',
          avatarColor: 'pink',
          isBot: false,
          team: null,
          score: 0,
          lives: 3,
          isReady: true,
          lastSeenAtMs: 100_000,
        },
      ],
    };

    expect(wasKickedFromRoom(room, 'u1')).toBe(false);
    expect(wasKickedFromRoom(room, 'u2')).toBe(true);
  });

  it('mengakhiri pertandingan bila manusia terhubung kurang dari batas selama 30 detik', () => {
    const twoHumansOneAway = [
      { isBot: false, lastSeenAtMs: 100_000 },
      { isBot: false, lastSeenAtMs: 50_000 },
    ];
    expect(shouldEndForDisconnect(twoHumansOneAway, 100_000, 70_000)).toBe(true);
    expect(shouldEndForDisconnect(twoHumansOneAway, 100_000, 80_000)).toBe(false);

    const oneHumanWithBot = [
      { isBot: false, lastSeenAtMs: 100_000 },
      { isBot: true, lastSeenAtMs: 0 },
    ];
    expect(shouldEndForDisconnect(oneHumanWithBot, 100_000, 50_000)).toBe(false);
  });
});

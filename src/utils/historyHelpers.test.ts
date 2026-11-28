import { countHumanMatches, filterHumanPlayers } from './historyHelpers';

describe('historyHelpers', () => {
  it('memisahkan bot dari daftar peserta dan hitungan riwayat pemain', () => {
    const players = [
      { userId: 'u1', isBot: false },
      { userId: null, isBot: true },
      { userId: 'u2', isBot: false },
    ];
    expect(filterHumanPlayers(players)).toHaveLength(2);
    expect(countHumanMatches([{ players }], 'u1')).toBe(1);
    expect(countHumanMatches([{ players: [{ userId: null, isBot: true }] }], 'u1')).toBe(0);
  });
});

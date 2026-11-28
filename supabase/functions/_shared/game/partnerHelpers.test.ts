import { fillSubjectForViewer, pairUpPlayers, shouldHidePartnerDetail } from './partnerHelpers.ts';

describe('partnerHelpers', () => {
  it('mengisi {subject} menjadi kamu bagi subjek dan nama pasangan bagi penebak', () => {
    const template = 'Kalau lagi bad mood, {subject} paling butuh apa?';
    expect(fillSubjectForViewer(template, 'p1', 'p1', 'Sari')).toBe(
      'Kalau lagi bad mood, kamu paling butuh apa?',
    );
    expect(fillSubjectForViewer(template, 'p2', 'p1', 'Sari')).toBe(
      'Kalau lagi bad mood, Sari paling butuh apa?',
    );
  });

  it('memasangkan 2 atau 4 pemain ke pasangan tim A/B dan memeriksa privasi rincian', () => {
    const two = pairUpPlayers([
      { id: 'p1', team: null },
      { id: 'p2', team: null },
    ]);
    expect(two).toHaveLength(1);
    expect(two[0]?.team).toBe('A');

    const four = pairUpPlayers([
      { id: 'p1', team: 'A' },
      { id: 'p2', team: 'A' },
      { id: 'p3', team: 'B' },
      { id: 'p4', team: 'B' },
    ]);
    expect(four).toHaveLength(2);
    expect(shouldHidePartnerDetail('HEART_TO_HEART', 4)).toBe(true);
    expect(shouldHidePartnerDetail('HEART_TO_HEART', 2)).toBe(false);
  });
});

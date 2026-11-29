import {
  formatOptionalSubjectText,
  formatSubjectText,
  resolveRoundSubject,
} from './partnerText.ts';

describe('partnerText', () => {
  it('mengganti semua penanda {subject} pada teks soal', () => {
    const template = 'Kalau {subject} lagi bad mood, {subject} paling butuh apa?';
    expect(formatSubjectText(template, 'kamu')).toBe(
      'Kalau kamu lagi bad mood, kamu paling butuh apa?',
    );
    expect(formatSubjectText(template, 'Sari')).toBe(
      'Kalau Sari lagi bad mood, Sari paling butuh apa?',
    );
    expect(formatSubjectText('Date ideal versi kamu?', 'Sari')).toBe('Date ideal versi kamu?');
  });

  it('menangani teks konteks opsional dengan aman', () => {
    expect(formatOptionalSubjectText(null, 'Sari')).toBeNull();
    expect(formatOptionalSubjectText(undefined, 'Sari')).toBeNull();
    expect(formatOptionalSubjectText('Saat {subject} pulang kerja.', 'Budi')).toBe(
      'Saat Budi pulang kerja.',
    );
  });

  it('menentukan subjek ronde bergantian untuk pasangan 2 pemain', () => {
    const players = [
      { id: 'p1', displayName: 'Sari', team: null },
      { id: 'p2', displayName: 'Budi', team: null },
    ] as const;

    const r1ForP1 = resolveRoundSubject(players, 1, 'p1');
    expect(r1ForP1).toEqual({
      subjectId: 'p1',
      subjectName: 'Sari',
      partnerId: 'p2',
      partnerName: 'Budi',
      isCurrentPlayerSubject: true,
    });

    const r1ForP2 = resolveRoundSubject(players, 1, 'p2');
    expect(r1ForP2).toEqual({
      subjectId: 'p1',
      subjectName: 'Sari',
      partnerId: 'p1',
      partnerName: 'Sari',
      isCurrentPlayerSubject: false,
    });

    const r2ForP1 = resolveRoundSubject(players, 2, 'p1');
    expect(r2ForP1?.subjectId).toBe('p2');
    expect(r2ForP1?.isCurrentPlayerSubject).toBe(false);

    const r2ForP2 = resolveRoundSubject(players, 2, 'p2');
    expect(r2ForP2?.subjectId).toBe('p2');
    expect(r2ForP2?.isCurrentPlayerSubject).toBe(true);
  });

  it('menentukan subjek ronde sesuai tim pada room 4 pemain', () => {
    const players = [
      { id: 'a1', displayName: 'Sari', team: 'A' },
      { id: 'a2', displayName: 'Budi', team: 'A' },
      { id: 'b1', displayName: 'Dina', team: 'B' },
      { id: 'b2', displayName: 'Raka', team: 'B' },
    ] as const;

    const r1ForB2 = resolveRoundSubject(players, 1, 'b2');
    expect(r1ForB2).toEqual({
      subjectId: 'b1',
      subjectName: 'Dina',
      partnerId: 'b1',
      partnerName: 'Dina',
      isCurrentPlayerSubject: false,
    });

    const r2ForB2 = resolveRoundSubject(players, 2, 'b2');
    expect(r2ForB2).toEqual({
      subjectId: 'b2',
      subjectName: 'Raka',
      partnerId: 'b1',
      partnerName: 'Dina',
      isCurrentPlayerSubject: true,
    });
  });

  it('mengembalikan null bila pemain tidak membentuk pasangan', () => {
    const threePlayers = [
      { id: 'p1', displayName: 'Sari', team: null },
      { id: 'p2', displayName: 'Budi', team: null },
      { id: 'p3', displayName: 'Dina', team: null },
    ] as const;
    expect(resolveRoundSubject(threePlayers, 1, 'p1')).toBeNull();
  });
});

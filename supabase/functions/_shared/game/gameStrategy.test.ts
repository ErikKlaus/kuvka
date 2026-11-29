import { GAME_MODES } from './gameMode.ts';
import {
  arcadeMode,
  compatibilityPercent,
  determineWinner,
  doodleMode,
  filterPartnerDetail,
  getStrategy,
  matchMode,
  rankSurvival,
  speedBattleMode,
  survivalMode,
  tagTeamMode,
} from './gameStrategy.ts';
import type { PartnerDetail } from './gameStrategy.ts';

describe('gameStrategy registry', () => {
  it('getStrategy covers every mode', () => {
    for (const mode of GAME_MODES) {
      const strategy = getStrategy(mode);
      expect(typeof strategy.pickResponders).toBe('function');
      expect(typeof strategy.scoreRound).toBe('function');
      expect(typeof strategy.isFinished).toBe('function');
    }
  });
});

describe('speedBattleMode', () => {
  it('scores a correct answer by remaining time and sums team score with four players', () => {
    const result = speedBattleMode.scoreRound({
      mode: 'SPEED_BATTLE',
      roundNo: 1,
      totalRounds: 10,
      durationMs: 10000,
      correctChoiceId: 'c1',
      players: [
        { id: 'p1', team: 'A', score: 0, lives: 0 },
        { id: 'p2', team: 'A', score: 0, lives: 0 },
        { id: 'p3', team: 'B', score: 0, lives: 0 },
        { id: 'p4', team: 'B', score: 0, lives: 0 },
      ],
      answers: [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 2000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 5000 },
        { playerId: 'p3', kind: 'ANSWER', choiceId: 'c2', value: null, elapsedMs: 1000 },
      ],
    });

    expect(result.scoreDeltas.p1).toBe(180);
    expect(result.scoreDeltas.p2).toBe(150);
    expect(result.scoreDeltas.p3).toBe(0);
    expect(result.scoreDeltas.p4).toBe(0);
    expect(result.teamDeltas.A).toBe(330);
    expect(result.teamDeltas.B).toBe(0);
  });

  it('returns a draw on equal totals', () => {
    expect(
      determineWinner([
        { id: 'A', score: 400 },
        { id: 'B', score: 400 },
      ]),
    ).toEqual({ isDraw: true, winnerIds: ['A', 'B'] });
  });
});

describe('survivalMode', () => {
  it('finishes when one player is left and ranks by lives then score', () => {
    expect(
      survivalMode.isFinished({
        roundNo: 3,
        totalRounds: 10,
        players: [
          { id: 'p1', team: null, score: 200, lives: 2 },
          { id: 'p2', team: null, score: 300, lives: 0 },
        ],
      }),
    ).toBe(true);

    const ranked = rankSurvival([
      { playerId: 'p1', lives: 0, score: 200 },
      { playerId: 'p2', lives: 0, score: 350 },
    ]);
    expect(ranked[0]?.playerId).toBe('p2');
  });
});

describe('tagTeamMode', () => {
  it('alternates responders each round and rejects an answer from the waiting partner', () => {
    const players = [
      { id: 'a1', team: 'A' as const, score: 0, lives: 0 },
      { id: 'a2', team: 'A' as const, score: 0, lives: 0 },
      { id: 'b1', team: 'B' as const, score: 0, lives: 0 },
      { id: 'b2', team: 'B' as const, score: 0, lives: 0 },
    ];
    expect(tagTeamMode.pickResponders({ players, roundNo: 1 })).toEqual(['a1', 'b1']);
    expect(tagTeamMode.pickResponders({ players, roundNo: 2 })).toEqual(['a2', 'b2']);

    const result = tagTeamMode.scoreRound({
      mode: 'TAG_TEAM',
      roundNo: 1,
      totalRounds: 10,
      durationMs: 10000,
      correctChoiceId: 'c1',
      players,
      answers: [
        { playerId: 'a2', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 1000 },
        { playerId: 'a1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 5000 },
      ],
    });
    expect(result.scoreDeltas.a2).toBe(0);
    expect(result.scoreDeltas.a1).toBe(150);
  });
});

describe('matchMode and privacy', () => {
  it('scores Know Your Partner in both directions with Perfect Sync and no answer key', () => {
    const players = [
      { id: 'p1', team: 'A' as const, score: 0, lives: 0 },
      { id: 'p2', team: 'A' as const, score: 0, lives: 0 },
    ];
    const bothRight = matchMode.scoreRound({
      mode: 'KNOW_YOUR_PARTNER',
      roundNo: 1,
      totalRounds: 10,
      durationMs: 30000,
      correctChoiceId: null,
      players,
      answers: [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 2000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c2', value: null, elapsedMs: 2500 },
        { playerId: 'p1', kind: 'GUESS', choiceId: 'c2', value: null, elapsedMs: 5000 },
        { playerId: 'p2', kind: 'GUESS', choiceId: 'c1', value: null, elapsedMs: 6000 },
      ],
    });
    expect(bothRight.scoreDeltas).toEqual({ p1: 150, p2: 150 });
    expect(bothRight.matches).toEqual({ p1: true, p2: true });
    expect(bothRight.perfectSyncPairs).toEqual(['A']);

    const oneRight = matchMode.scoreRound({
      mode: 'KNOW_YOUR_PARTNER',
      roundNo: 2,
      totalRounds: 10,
      durationMs: 30000,
      correctChoiceId: null,
      players,
      answers: [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 2000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c2', value: null, elapsedMs: 2500 },
        { playerId: 'p1', kind: 'GUESS', choiceId: 'c2', value: null, elapsedMs: 5000 },
        { playerId: 'p2', kind: 'GUESS', choiceId: 'c3', value: null, elapsedMs: 6000 },
      ],
    });
    expect(oneRight.scoreDeltas).toEqual({ p1: 100, p2: 0 });
    expect(oneRight.matches).toEqual({ p1: true, p2: false });
    expect(oneRight.perfectSyncPairs).toEqual([]);

    const emptyOrWrong = matchMode.scoreRound({
      mode: 'KNOW_YOUR_PARTNER',
      roundNo: 3,
      totalRounds: 10,
      durationMs: 30000,
      correctChoiceId: null,
      players,
      answers: [{ playerId: 'p1', kind: 'GUESS', choiceId: 'c2', value: null, elapsedMs: 5000 }],
    });
    expect(emptyOrWrong.scoreDeltas).toEqual({ p1: 0, p2: 0 });
    expect(emptyOrWrong.matches).toEqual({ p1: false, p2: false });
    expect(emptyOrWrong.perfectSyncPairs).toEqual([]);
  });

  it('grants perfect sync bonus when both guess right and counts guess on empty answer as wrong', () => {
    const players = [
      { id: 'p1', team: 'A' as const, score: 0, lives: 0 },
      { id: 'p2', team: 'A' as const, score: 0, lives: 0 },
    ];
    const sync = matchMode.scoreRound({
      mode: 'HEART_TO_HEART',
      roundNo: 1,
      totalRounds: 10,
      durationMs: 30000,
      correctChoiceId: null,
      players,
      answers: [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 2000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c3', value: null, elapsedMs: 2000 },
        { playerId: 'p1', kind: 'GUESS', choiceId: 'c3', value: null, elapsedMs: 4000 },
        { playerId: 'p2', kind: 'GUESS', choiceId: 'c1', value: null, elapsedMs: 4000 },
      ],
    });
    expect(sync.scoreDeltas).toEqual({ p1: 150, p2: 150 });
    expect(sync.perfectSyncPairs).toEqual(['A']);

    const empty = matchMode.scoreRound({
      mode: 'HEART_TO_HEART',
      roundNo: 2,
      totalRounds: 10,
      durationMs: 30000,
      correctChoiceId: null,
      players,
      answers: [{ playerId: 'p1', kind: 'GUESS', choiceId: 'c1', value: null, elapsedMs: 4000 }],
    });
    expect(empty.scoreDeltas).toEqual({ p1: 0, p2: 0 });
  });

  it('computes compatibility percent from matches in This or That', () => {
    const result = matchMode.scoreRound({
      mode: 'THIS_OR_THAT',
      roundNo: 1,
      totalRounds: 5,
      durationMs: 10000,
      correctChoiceId: null,
      players: [
        { id: 'p1', team: 'A', score: 0, lives: 0 },
        { id: 'p2', team: 'A', score: 0, lives: 0 },
      ],
      answers: [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 1000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 8000 },
      ],
    });
    expect(result.scoreDeltas).toEqual({ p1: 100, p2: 100 });
    expect(compatibilityPercent(4, 5)).toBe(80);
  });

  it('hides detail from the other team in 4-player Heart to Heart and Know Your Partner', () => {
    const details: readonly PartnerDetail[] = [
      { team: 'A', answers: { p1: 'c1' }, guesses: { p2: 'c1' } },
      { team: 'B', answers: { p3: 'c2' }, guesses: { p4: 'c2' } },
    ];
    const filteredH2H = filterPartnerDetail('HEART_TO_HEART', 4, 'A', details);
    expect(filteredH2H).toHaveLength(1);
    expect(filteredH2H[0]?.team).toBe('A');

    const filteredKyp = filterPartnerDetail('KNOW_YOUR_PARTNER', 4, 'B', details);
    expect(filteredKyp).toHaveLength(1);
    expect(filteredKyp[0]?.team).toBe('B');
  });
});

describe('doodleMode and arcadeMode', () => {
  it('returns no score and finishes after the last round in doodleMode', () => {
    const res = doodleMode.scoreRound({
      mode: 'DOODLE_DATE',
      roundNo: 5,
      totalRounds: 5,
      durationMs: 45000,
      correctChoiceId: null,
      players: [
        { id: 'p1', team: 'A', score: 0, lives: 0 },
        { id: 'p2', team: 'A', score: 0, lives: 0 },
      ],
      answers: [],
    });
    expect(res.scoreDeltas).toEqual({ p1: 0, p2: 0 });
    expect(doodleMode.isFinished({ roundNo: 5, totalRounds: 5, players: [] })).toBe(true);
  });

  it('sums round scores and clamps negative round score to zero in arcadeMode', () => {
    const res = arcadeMode.scoreRound({
      mode: 'ARCADE_RUSH',
      roundNo: 1,
      totalRounds: 3,
      durationMs: 45000,
      correctChoiceId: null,
      players: [
        { id: 'p1', team: 'A', score: 0, lives: 0 },
        { id: 'p2', team: 'A', score: 0, lives: 0 },
      ],
      answers: [
        { playerId: 'p1', kind: 'SCORE', choiceId: null, value: 240, elapsedMs: 45000 },
        { playerId: 'p2', kind: 'SCORE', choiceId: null, value: -40, elapsedMs: 45000 },
      ],
    });
    expect(res.scoreDeltas).toEqual({ p1: 240, p2: 0 });
    expect(res.teamDeltas.A).toBe(240);
  });
});

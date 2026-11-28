import { ARCADE_REFERENCE_SCORE_PER_SECOND, hashSeed, mulberry32 } from './arcade.ts';
import { botSeedString } from './bots.ts';
import { simulateBotAnswer, simulateBotScore } from './botSimulator.ts';
import { STUDY_CASE_READ_MS } from './questionStyle.ts';

const SAMPLE_QUESTION = {
  choices: [
    { id: 'c1', isCorrect: true },
    { id: 'c2', isCorrect: false },
    { id: 'c3', isCorrect: false },
    { id: 'c4', isCorrect: false },
  ],
  durationMs: 10000,
};

describe('simulateBotAnswer', () => {
  it('returns the same answer for the same seed and elapsed stays inside the level range', () => {
    const seed = hashSeed(botSeedString('room-1', 2, 'bot-1'));
    const first = simulateBotAnswer(SAMPLE_QUESTION, 'NORMAL', mulberry32(seed));
    const second = simulateBotAnswer(SAMPLE_QUESTION, 'NORMAL', mulberry32(seed));

    expect(first).toEqual(second);
    expect(first.elapsedMs).toBeGreaterThanOrEqual(3000);
    expect(first.elapsedMs).toBeLessThanOrEqual(6000);
  });

  it('hits roughly 50 70 90 percent over 1000 seeds', () => {
    const expectations = [
      { level: 'EASY' as const, target: 0.5 },
      { level: 'NORMAL' as const, target: 0.7 },
      { level: 'HARD' as const, target: 0.9 },
    ];

    for (const { level, target } of expectations) {
      let correctCount = 0;
      for (let i = 0; i < 1000; i += 1) {
        const res = simulateBotAnswer(
          SAMPLE_QUESTION,
          level,
          mulberry32(hashSeed(`dist:${level}:${i}`)),
        );
        if (res.choiceId === 'c1') correctCount += 1;
      }
      const rate = correctCount / 1000;
      expect(Math.abs(rate - target)).toBeLessThanOrEqual(0.05);
    }
  });

  it('bot answers only after the read time on Study Case', () => {
    const res = simulateBotAnswer(
      { ...SAMPLE_QUESTION, durationMs: 30000, kind: 'STUDY_CASE' },
      'HARD',
      mulberry32(42),
    );
    expect(res.elapsedMs).toBeGreaterThanOrEqual(STUDY_CASE_READ_MS + 4500);
    expect(res.elapsedMs).toBeLessThanOrEqual(STUDY_CASE_READ_MS + 12000);
  });
});

describe('simulateBotScore', () => {
  it('stays in 40 to 55 percent for Easy, 55 to 75 for Normal, and 75 to 90 for Hard', () => {
    const seconds = 45;
    const ref = ARCADE_REFERENCE_SCORE_PER_SECOND * seconds;

    const easy = simulateBotScore('EASY', seconds, mulberry32(101));
    expect(easy).toBeGreaterThanOrEqual(Math.floor(ref * 0.4));
    expect(easy).toBeLessThanOrEqual(Math.ceil(ref * 0.55));

    const normal = simulateBotScore('NORMAL', seconds, mulberry32(202));
    expect(normal).toBeGreaterThanOrEqual(Math.floor(ref * 0.55));
    expect(normal).toBeLessThanOrEqual(Math.ceil(ref * 0.75));

    const hard = simulateBotScore('HARD', seconds, mulberry32(303));
    expect(hard).toBeGreaterThanOrEqual(Math.floor(ref * 0.75));
    expect(hard).toBeLessThanOrEqual(Math.ceil(ref * 0.9));
  });
});

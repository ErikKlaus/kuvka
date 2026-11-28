import { ARCADE_MAX_SCORE_PER_SECOND, ARCADE_SUBMIT_GRACE_MS } from './arcade.ts';
import { applyHeartCatch, isArcadeScoreAllowed, spawnHeartSequence } from './heartCatchRules.ts';

describe('heartCatchRules', () => {
  it('spawns the same sequence for a fixed seed', () => {
    const a = spawnHeartSequence(98765, 20);
    const b = spawnHeartSequence(98765, 20);
    expect(a).toEqual(b);
  });

  it('raises the multiplier every 5 catches up to 3x and resets on cracked or missed', () => {
    let state = { score: 0, streak: 0, multiplier: 1 };
    for (let i = 0; i < 5; i += 1) {
      state = applyHeartCatch(state, 'PINK');
    }
    expect(state.streak).toBe(5);
    expect(state.multiplier).toBe(2);

    for (let i = 0; i < 10; i += 1) {
      state = applyHeartCatch(state, 'PINK');
    }
    expect(state.multiplier).toBe(3);

    state = applyHeartCatch(state, 'CRACKED');
    expect(state.streak).toBe(0);
    expect(state.multiplier).toBe(1);
  });

  it('rejects a score above max per second and accepts a submit within the 2 second grace', () => {
    const deadline = 100000;
    expect(isArcadeScoreAllowed(ARCADE_MAX_SCORE_PER_SECOND * 10 + 1, 10, deadline, deadline)).toBe(
      false,
    );
    expect(isArcadeScoreAllowed(500, 10, deadline + ARCADE_SUBMIT_GRACE_MS, deadline)).toBe(true);
    expect(isArcadeScoreAllowed(500, 10, deadline + ARCADE_SUBMIT_GRACE_MS + 1, deadline)).toBe(
      false,
    );
  });
});

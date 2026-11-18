import assert from 'node:assert';
import { GAME_MODES } from './gameMode.ts';
import { MODE_RULES, canUseBots, isPlayerCountAllowed } from './modeRules.ts';
import { speedScore, compatibilityPercent } from './scoring.ts';
import { hashSeed, mulberry32, comboMultiplier } from './arcade.ts';
import { ROOM_CODE_ALPHABET, canTransition } from './roomStatus.ts';
import { isValidRoomCode, parseInviteLink } from './validation.ts';
import { rankSurvival } from './survival.ts';
import { copyKeyFor } from './errorCodes.ts';
import { HISTORY_PAGE_SIZE, MAX_PAGE_LIMIT, clampPageLimit } from './limits.ts';

test('keeps game constants consistent', () => {
  assert.strictEqual(GAME_MODES.length, 8);
  assert.strictEqual(MODE_RULES.TAG_TEAM.minPlayers, 4);
  assert.ok(isPlayerCountAllowed('SPEED_BATTLE', 3));
  assert.ok(!isPlayerCountAllowed('KNOW_YOUR_PARTNER', 3));
  assert.ok(!canUseBots('DOODLE_DATE'));
  assert.ok(canUseBots('ARCADE_RUSH'));
  assert.ok(GAME_MODES.every((m) => MODE_RULES[m].humanOnly === !MODE_RULES[m].botsAllowed));

  assert.strictEqual(speedScore(10000, 10000), 200);
  assert.strictEqual(speedScore(0, 10000), 100);
  assert.strictEqual(speedScore(5000, 10000), 150);
  assert.strictEqual(compatibilityPercent(7, 10), 70);

  const a = mulberry32(hashSeed('r:1:p'));
  const b = mulberry32(hashSeed('r:1:p'));
  assert.deepStrictEqual([a(), a(), a()], [b(), b(), b()]);
  assert.strictEqual(comboMultiplier(15), 3);
  assert.strictEqual(comboMultiplier(4), 1);

  assert.ok(!/[01OI]/.test(ROOM_CODE_ALPHABET));
  assert.ok(isValidRoomCode('ABC234'));
  assert.ok(!isValidRoomCode('ABCO34'));
  assert.strictEqual(parseInviteLink('kuvka://r/ABC234?x=1'), 'ABC234');

  assert.ok(canTransition('LOBBY', 'COUNTDOWN'));
  assert.ok(canTransition('REVEAL', 'FINISHED'));
  assert.ok(!canTransition('LOBBY', 'QUESTION'));
  assert.ok(!canTransition('FINISHED', 'QUESTION'));

  const ranked = rankSurvival([
    { playerId: 'a', lives: 1, score: 500 },
    { playerId: 'b', lives: 2, score: 100 },
  ]);
  assert.strictEqual(ranked[0]?.playerId, 'b');
  assert.strictEqual(copyKeyFor('NOPE'), 'SERVER_ERROR');

  assert.strictEqual(clampPageLimit(500), MAX_PAGE_LIMIT);
  assert.strictEqual(clampPageLimit(0), 1);
  assert.strictEqual(clampPageLimit(Number.NaN), HISTORY_PAGE_SIZE);
  assert.strictEqual(clampPageLimit(12.9), 12);
});

import { GAME_MODES } from './gameMode.ts';
import { MODE_RULES, canUseBots, isPlayerCountAllowed } from './modeRules.ts';
import {
  isDetailPrivate,
  isDualAnswerMode,
  isUntimedMode,
  roundDurationSeconds,
} from './partnerRules.ts';
import { speedScore, compatibilityPercent } from './scoring.ts';
import { hashSeed, mulberry32, comboMultiplier } from './arcade.ts';
import { ROOM_CODE_ALPHABET, canTransition } from './roomStatus.ts';
import { isValidRoomCode, parseInviteLink } from './validation.ts';
import { rankSurvival } from './survival.ts';
import { copyKeyFor } from './errorCodes.ts';
import { HISTORY_PAGE_SIZE, MAX_PAGE_LIMIT, clampPageLimit } from './limits.ts';

describe('game constants', () => {
  it('keeps game constants consistent', () => {
    expect(GAME_MODES.length).toBe(8);
    expect(MODE_RULES.TAG_TEAM.minPlayers).toBe(4);
    expect(isPlayerCountAllowed('SPEED_BATTLE', 3)).toBe(true);
    expect(isPlayerCountAllowed('KNOW_YOUR_PARTNER', 3)).toBe(false);
    expect(canUseBots('DOODLE_DATE')).toBe(false);
    expect(canUseBots('ARCADE_RUSH')).toBe(true);
    expect(GAME_MODES.every((m) => MODE_RULES[m].humanOnly === !MODE_RULES[m].botsAllowed)).toBe(
      true,
    );

    expect(speedScore(10000, 10000)).toBe(200);
    expect(speedScore(0, 10000)).toBe(100);
    expect(speedScore(5000, 10000)).toBe(150);
    expect(compatibilityPercent(7, 10)).toBe(70);

    const a = mulberry32(hashSeed('r:1:p'));
    const b = mulberry32(hashSeed('r:1:p'));
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(comboMultiplier(15)).toBe(3);
    expect(comboMultiplier(4)).toBe(1);

    expect(/[01OI]/.test(ROOM_CODE_ALPHABET)).toBe(false);
    expect(isValidRoomCode('ABC234')).toBe(true);
    expect(isValidRoomCode('ABCO34')).toBe(false);
    expect(parseInviteLink('kuvka://r/ABC234?x=1')).toBe('ABC234');

    expect(canTransition('LOBBY', 'COUNTDOWN')).toBe(true);
    expect(canTransition('REVEAL', 'FINISHED')).toBe(true);
    expect(canTransition('LOBBY', 'QUESTION')).toBe(false);
    expect(canTransition('FINISHED', 'QUESTION')).toBe(false);

    const ranked = rankSurvival([
      { playerId: 'a', lives: 1, score: 500 },
      { playerId: 'b', lives: 2, score: 100 },
    ]);
    expect(ranked[0]?.playerId).toBe('b');
    expect(copyKeyFor('NOPE')).toBe('SERVER_ERROR');

    expect(clampPageLimit(500)).toBe(MAX_PAGE_LIMIT);
    expect(clampPageLimit(0)).toBe(1);
    expect(clampPageLimit(Number.NaN)).toBe(HISTORY_PAGE_SIZE);
    expect(clampPageLimit(12.9)).toBe(12);

    expect(MODE_RULES.KNOW_YOUR_PARTNER.subjectRule).toBe('BOTH');
    expect(isDualAnswerMode('KNOW_YOUR_PARTNER')).toBe(true);
    expect(isDualAnswerMode('HEART_TO_HEART')).toBe(true);
    expect(isDualAnswerMode('SPEED_BATTLE')).toBe(false);
    expect(isDualAnswerMode('THIS_OR_THAT')).toBe(false);
    expect(isUntimedMode('KNOW_YOUR_PARTNER')).toBe(true);
    expect(isUntimedMode('HEART_TO_HEART')).toBe(true);
    expect(isUntimedMode('SPEED_BATTLE')).toBe(false);
    expect(isUntimedMode('THIS_OR_THAT')).toBe(false);
    expect(roundDurationSeconds('KNOW_YOUR_PARTNER', 15)).toBe(0);
    expect(roundDurationSeconds('HEART_TO_HEART', 15)).toBe(0);
    expect(roundDurationSeconds('SPEED_BATTLE', 10)).toBe(10);
    expect(roundDurationSeconds('THIS_OR_THAT', 10)).toBe(10);
    expect(isDetailPrivate('KNOW_YOUR_PARTNER', 4)).toBe(true);
    expect(isDetailPrivate('KNOW_YOUR_PARTNER', 2)).toBe(false);
  });
});

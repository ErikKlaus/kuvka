import { MODE_RULES } from '@game/modeRules';

describe('@game alias', () => {
  it('resolves MODE_RULES via the @game alias', () => {
    expect(MODE_RULES.SPEED_BATTLE.minPlayers).toBe(2);
    expect(MODE_RULES.TAG_TEAM.maxPlayers).toBe(4);
  });
});

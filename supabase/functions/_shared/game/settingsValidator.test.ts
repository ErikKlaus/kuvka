import { defaultSettingsFor } from './roomSettings.ts';
import {
  canStartGame,
  normalizeSettings,
  teamsFor,
  validateSettings,
} from './settingsValidator.ts';

describe('validateSettings', () => {
  it('rejects a category that does not belong to the mode', () => {
    const settings = { ...defaultSettingsFor('SPEED_BATTLE'), category: 'relationship' };
    expect(validateSettings(settings)).toEqual({ ok: false, code: 'INVALID_SETTINGS' });
  });

  it('rejects rounds outside the mode options', () => {
    const settings = { ...defaultSettingsFor('DOODLE_DATE'), rounds: 10 };
    expect(validateSettings(settings)).toEqual({ ok: false, code: 'INVALID_SETTINGS' });
  });

  it('accepts Study Case answer times 20 30 45', () => {
    for (const answerTime of [20, 30, 45]) {
      const settings = {
        ...defaultSettingsFor('SPEED_BATTLE'),
        questionStyle: 'STUDY_CASE' as const,
        answerTime,
      };
      expect(validateSettings(settings)).toEqual({ ok: true });
    }
  });

  it('rejects Round Time values on a quiz mode answerTime', () => {
    const settings = {
      ...defaultSettingsFor('SPEED_BATTLE'),
      questionStyle: 'QUICK' as const,
      answerTime: 45,
    };
    expect(validateSettings(settings)).toEqual({ ok: false, code: 'INVALID_SETTINGS' });
  });

  it('rejects bots on a partner mode', () => {
    const settings = { ...defaultSettingsFor('HEART_TO_HEART'), bots: 1 };
    expect(validateSettings(settings)).toEqual({ ok: false, code: 'BOTS_NOT_ALLOWED' });
  });

  it('rejects lives outside 1 3 5', () => {
    const settings = { ...defaultSettingsFor('SURVIVAL'), lives: 2 };
    expect(validateSettings(settings)).toEqual({ ok: false, code: 'INVALID_SETTINGS' });
  });
});

describe('normalizeSettings', () => {
  it('resets inapplicable settings to defaults when mode changes', () => {
    const dirty = {
      ...defaultSettingsFor('HEART_TO_HEART'),
      bots: 2,
      lives: 5,
      category: 'general-knowledge',
    };
    const normalized = normalizeSettings(dirty);
    expect(normalized.bots).toBe(0);
    expect(normalized.lives).toBe(3);
    expect(normalized.category).toBeNull();
  });
});

describe('canStartGame', () => {
  it('returns every unmet reason', () => {
    const result = canStartGame({
      settings: defaultSettingsFor('TAG_TEAM'),
      players: [
        { id: 'p1', isBot: false, isReady: true, team: 'A' },
        { id: 'p2', isBot: false, isReady: false, team: 'B' },
      ],
      availableQuestions: 5,
    });
    expect(result.canStart).toBe(false);
    expect(result.reasons).toEqual(
      expect.arrayContaining(['NOT_ENOUGH_PLAYERS', 'NOT_ALL_READY', 'NOT_ENOUGH_QUESTIONS']),
    );
  });

  it('allows start when all humans are ready', () => {
    const result = canStartGame({
      settings: defaultSettingsFor('SPEED_BATTLE'),
      players: [
        { id: 'p1', isBot: false, isReady: true, team: null },
        { id: 'p2', isBot: false, isReady: true, team: null },
      ],
      availableQuestions: 20,
    });
    expect(result).toEqual({ canStart: true, reasons: [] });
  });
});

describe('teamsFor', () => {
  it('forms two teams with four players', () => {
    const assignment = teamsFor('SPEED_BATTLE', [
      { id: 'p1', isBot: false, isReady: true, team: 'A' },
      { id: 'p2', isBot: false, isReady: true, team: 'A' },
      { id: 'p3', isBot: false, isReady: true, team: 'B' },
      { id: 'b1', isBot: true, isReady: true, team: 'B' },
    ]);
    expect(assignment.isTeamGame).toBe(true);
    expect(assignment.teams.A).toEqual(['p1', 'p2']);
    expect(assignment.teams.B).toEqual(['p3', 'b1']);
  });

  it('plays solo with three players', () => {
    const assignment = teamsFor('SPEED_BATTLE', [
      { id: 'p1', isBot: false, isReady: true, team: null },
      { id: 'p2', isBot: false, isReady: true, team: null },
      { id: 'p3', isBot: false, isReady: true, team: null },
    ]);
    expect(assignment.isTeamGame).toBe(false);
    expect(assignment.solo).toEqual(['p1', 'p2', 'p3']);
  });
});

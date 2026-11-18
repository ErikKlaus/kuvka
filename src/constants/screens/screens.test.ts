import assert from 'node:assert';

import canvasTitles from './canvasTitles.json';
import { RELEASE_PLAN, screensInRelease } from './releasePlan';
import {
  RELEASE_IDS,
  REQUIREMENTS,
  requirementsByPriority,
  requirementsByRelease,
  screensForRequirement,
} from './requirements';
import { SCREEN_CATALOG } from './screenCatalog';
import {
  SCREEN_GROUPS,
  SCREEN_GROUP_IDS,
  groupCounts,
  groupOf,
  listScreenCodes,
} from './screenGroups';
import type { ScreenCode } from './screenGroups';
import { MISSING_SCREENS } from './missingScreens';
import { SCREEN_TRANSITIONS, USER_FLOWS, nextScreens } from './userFlows';

test('keeps the screen catalog in sync with the design canvas', () => {
  const EXPECTED_SCREEN_COUNT = 50;
  const EXPECTED_REQUIREMENT_COUNT = 95;
  const EXPECTED_FR_COUNT = 69;

  const templateTitles: readonly string[] = canvasTitles;
  const codes = listScreenCodes();
  const catalogTitles = codes.map((code) => SCREEN_CATALOG[code].title);

  assert.strictEqual(templateTitles.length, EXPECTED_SCREEN_COUNT);
  assert.strictEqual(codes.length, EXPECTED_SCREEN_COUNT);
  assert.deepStrictEqual([...catalogTitles].sort(), [...templateTitles].sort());
  assert.strictEqual(Object.keys(SCREEN_CATALOG).length, EXPECTED_SCREEN_COUNT);

  const templateGroupCount = (prefix: RegExp): number =>
    templateTitles.filter((t) => prefix.test(t)).length;
  assert.strictEqual(templateGroupCount(/^A\d/), SCREEN_GROUPS.ASSET.length);
  assert.strictEqual(templateGroupCount(/^0\d /), SCREEN_GROUPS.MAIN.length);
  assert.strictEqual(templateGroupCount(/^M\d/), SCREEN_GROUPS.MODE.length);
  assert.strictEqual(templateGroupCount(/^P\d/), SCREEN_GROUPS.PROFILE.length);
  assert.strictEqual(templateGroupCount(/^N\d/), SCREEN_GROUPS.NEGATIVE.length);
  assert.strictEqual(templateGroupCount(/^W\d/), SCREEN_GROUPS.REQUIRED.length);
  assert.strictEqual(templateGroupCount(/^S\d/), SCREEN_GROUPS.STUDY_CASE.length);
  assert.deepStrictEqual(
    groupCounts().map((item) => item.count),
    [2, 6, 10, 3, 12, 9, 8],
  );

  assert.strictEqual(new Set(codes).size, codes.length);
  for (const code of codes) {
    const owners = SCREEN_GROUP_IDS.filter((g) =>
      (SCREEN_GROUPS[g] as readonly ScreenCode[]).includes(code),
    );
    assert.strictEqual(owners.length, 1);
    assert.strictEqual(groupOf(code), owners[0]);
    const screen = SCREEN_CATALOG[code];
    assert.strictEqual(screen.code, code);
    assert.strictEqual(screen.status, 'NOT_STARTED');
    assert.strictEqual(screen.width, screen.group === 'ASSET' ? 1200 : 390);
    assert.strictEqual(screen.height, 844);
    assert.strictEqual(screen.usesMascot, screen.mascotPose !== null);
    assert.ok(screen.accessibilityNotes.length > 0);
    assert.ok(nextScreens(code) === SCREEN_TRANSITIONS[code]);
    for (const target of SCREEN_TRANSITIONS[code]) assert.ok(target in SCREEN_CATALOG);
  }
  assert.deepStrictEqual(
    codes.filter((code) => SCREEN_CATALOG[code].isHero),
    ['01', '05', 'W4'],
  );

  const requirementIds = new Set(REQUIREMENTS.map((item) => item.id));
  assert.strictEqual(requirementIds.size, REQUIREMENTS.length);
  assert.strictEqual(REQUIREMENTS.length, EXPECTED_REQUIREMENT_COUNT);
  assert.strictEqual(
    REQUIREMENTS.filter((item) => item.id.startsWith('FR-')).length,
    EXPECTED_FR_COUNT,
  );
  for (const code of codes) {
    for (const id of SCREEN_CATALOG[code].requirementIds) assert.ok(requirementIds.has(id));
  }
  for (const item of REQUIREMENTS) {
    assert.ok(item.screens.length > 0 || (item.note ?? '').length > 0);
    for (const code of item.screens) assert.ok(code in SCREEN_CATALOG);
    assert.deepStrictEqual(screensForRequirement(item.id), item.screens);
  }
  assert.strictEqual(
    REQUIREMENTS.filter((item) => item.id.startsWith('FR-')).every(
      (item) => item.screens.length > 0,
    ),
    true,
  );

  assert.strictEqual(
    RELEASE_IDS.reduce((sum, release) => sum + requirementsByRelease(release).length, 0),
    EXPECTED_REQUIREMENT_COUNT,
  );
  assert.strictEqual(
    (['P0', 'P1', 'P2'] as const).reduce((sum, p) => sum + requirementsByPriority(p).length, 0),
    EXPECTED_REQUIREMENT_COUNT,
  );
  assert.strictEqual(
    RELEASE_IDS.reduce((sum, release) => sum + screensInRelease(release).length, 0),
    EXPECTED_SCREEN_COUNT,
  );
  assert.deepStrictEqual(RELEASE_PLAN.R1.screens, screensInRelease('R1'));

  assert.strictEqual(USER_FLOWS.length, 4);
  for (const flow of USER_FLOWS) {
    for (const step of flow.steps) assert.ok(step.screen in SCREEN_CATALOG);
  }
  assert.strictEqual(MISSING_SCREENS.length, 7);
});

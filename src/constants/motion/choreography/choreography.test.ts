import assert from 'node:assert';

import { CONFETTI_MAX_PARTICLES, CONFETTI_PRESETS, confettiPlan } from './confetti';
import { SCREEN_CODES } from './screens';

test('keeps choreography presets valid', () => {
  const EXPECTED_SCREEN_COUNT = 50;
  const SEED = 20260101;

  for (const name of Object.keys(CONFETTI_PRESETS) as (keyof typeof CONFETTI_PRESETS)[]) {
    const first = confettiPlan(name, SEED);
    assert.deepStrictEqual(first, confettiPlan(name, SEED));
    assert.ok(first.length <= CONFETTI_MAX_PARTICLES);
    assert.notDeepStrictEqual(first, confettiPlan(name, SEED + 1));
  }

  const required: string[] = ['A1', 'A2', '01', '02', '03', '04', '05', '06'];
  for (let i = 1; i <= 8; i += 1) required.push(`M${i}`);
  for (let i = 1; i <= 3; i += 1) required.push(`P${i}`);
  for (let i = 1; i <= 12; i += 1) required.push(`N${i}`);
  for (let i = 1; i <= 9; i += 1) required.push(`W${i}`);
  for (let i = 1; i <= 8; i += 1) required.push(`S${i}`);
  required.push('M5_2', 'M7_2');

  assert.strictEqual(required.length, EXPECTED_SCREEN_COUNT);
  for (const code of required) assert.ok((SCREEN_CODES as readonly string[]).includes(code), code);
  assert.strictEqual(SCREEN_CODES.length, EXPECTED_SCREEN_COUNT);
});

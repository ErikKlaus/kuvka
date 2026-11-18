import assert from 'node:assert';

import { ALL_PRESETS } from './componentPresets';
import { resolveMotion, toTimingConfig } from './reducedMotion';
import { ScreenTransitions } from './screenTransitions';
import { staggerDelay } from './stagger';
import { ANIMATABLE_PROPERTIES } from './types';
import type { MotionPreset } from './types';

test('keeps motion presets valid', () => {
  const BANNED = ['width', 'height', 'top', 'left', 'right', 'bottom', 'shadow', 'elevation'];
  const LITE_OFF = ['bounce', 'confetti', 'mascot', 'transition'];
  const transitionPresets: MotionPreset[] = Object.values(ScreenTransitions).flatMap((t) => [
    t.enter,
    t.exit,
    t.reducedMotion,
  ]);
  const all: MotionPreset[] = [...ALL_PRESETS, ...transitionPresets];

  function keysOf(preset: MotionPreset): string[] {
    const steps = (preset.keyframes ?? []).flatMap((s) => Object.keys(s.values));
    return [...Object.keys(preset.from ?? {}), ...Object.keys(preset.to ?? {}), ...steps];
  }

  for (const preset of all) {
    for (const key of keysOf(preset)) {
      assert.ok(!BANNED.includes(key), `properti terlarang: ${key}`);
      assert.ok((ANIMATABLE_PROPERTIES as readonly string[]).includes(key), `tak dikenal: ${key}`);
    }
    assert.ok(preset.duration >= 0, 'durasi negatif');
    assert.ok(toTimingConfig(preset).duration >= 0);
    assert.strictEqual(resolveMotion(preset, 'full'), preset);
  }

  const liteOff = all.filter((p) => LITE_OFF.includes(p.group));
  assert.ok(liteOff.length > 0);
  for (const preset of liteOff) assert.strictEqual(resolveMotion(preset, 'lite').duration, 0);
  for (const preset of all.filter((p) => p.group !== 'timer')) {
    assert.strictEqual(resolveMotion(preset, 'reduced').duration, 0);
  }
  assert.strictEqual(staggerDelay(100, 40, 240), 240);
  assert.strictEqual(staggerDelay(0, 40, 240), 0);
});

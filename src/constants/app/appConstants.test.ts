import assert from 'node:assert/strict';

import { buildAssetPath, buildAssetUrl, isValidAssetName } from './assets.ts';
import { readPublicEnv } from './env.ts';
import { getHapticStrength } from './haptics.ts';
import { getReconnectDelayMs } from './network.ts';
import { shouldEnableLiteMode } from './performance.ts';
import { OPEN_QUESTIONS, OWNER_DEPENDENCIES, RELEASES } from './release.ts';
import { buildInviteLink, parseInviteLink, resolveRoutePath } from './routes.ts';

assert.equal(buildAssetUrl('https://cdn.example/', '/flags/jp.svg'), 'https://cdn.example/flags/jp.svg');
assert.equal(buildAssetUrl('https://cdn.example', 'flags/jp.svg'), 'https://cdn.example/flags/jp.svg');
assert.equal(buildAssetPath('flags', 'jp', 'svg'), 'flags/jp.svg');
assert.ok(isValidAssetName('eiffel-tower-v2'));
assert.ok(!isValidAssetName('Eiffel_Tower'));

const emptyEnv = {
  supabaseUrl: undefined,
  supabasePublishableKey: 'k',
  assetBaseUrl: ' ',
  googleWebClientId: 'g',
};
assert.throws(() => readPublicEnv(emptyEnv), /EXPO_PUBLIC_SUPABASE_URL.*EXPO_PUBLIC_ASSET_BASE_URL/);
const fullEnv = { supabaseUrl: 'u', supabasePublishableKey: 'k', assetBaseUrl: 'a', googleWebClientId: 'g' };
assert.deepEqual(readPublicEnv(fullEnv), fullEnv);

assert.equal(RELEASES.length, 6);
assert.equal(OWNER_DEPENDENCIES.length, 10);
assert.equal(OPEN_QUESTIONS.length, 10);

assert.equal(parseInviteLink(buildInviteLink('ABC234')), 'ABC234');
assert.equal(parseInviteLink('kuvka://r/ABC0O1'), null);
assert.equal(resolveRoutePath('Lobby', { code: 'ABC234' }), '/lobby/ABC234');

assert.equal(getReconnectDelayMs(0), 1000);
assert.equal(getReconnectDelayMs(9), 8000);
assert.equal(getHapticStrength('lockedIn', 'OFF'), null);
assert.equal(getHapticStrength('lockedIn', 'ON'), 'LIGHT');
assert.ok(shouldEnableLiteMode(2 * 1024 ** 3, 2020, false));
assert.ok(!shouldEnableLiteMode(6 * 1024 ** 3, 2022, false));

import { readFileSync } from 'node:fs';
import path from 'node:path';

import { FORBIDDEN_APP_SECRETS, PUBLIC_ENV_NAMES, readPublicEnv } from './env';

const EXAMPLE_PATH = path.resolve(__dirname, '..', '..', '..', '.env.example');

test('throws when a required env var is missing', () => {
  const empty = {
    supabaseUrl: '',
    supabasePublishableKey: ' ',
    assetBaseUrl: undefined,
    googleWebClientId: '',
  };
  expect(() => readPublicEnv(empty)).toThrow(/EXPO_PUBLIC_SUPABASE_URL/);
});

test('lists every public variable in .env.example without values', () => {
  const lines = readFileSync(EXAMPLE_PATH, 'utf8')
    .split('\n')
    .filter((l) => l && !l.startsWith('#'));
  const names = lines.map((l) => l.split('=')[0]);
  expect(names.sort()).toEqual(Object.values(PUBLIC_ENV_NAMES).sort());
  expect(lines.every((l) => l.endsWith('='))).toBe(true);
});

test('never lists a forbidden secret in .env.example', () => {
  const text = readFileSync(EXAMPLE_PATH, 'utf8');
  expect(FORBIDDEN_APP_SECRETS.some((secret) => text.includes(secret))).toBe(false);
});

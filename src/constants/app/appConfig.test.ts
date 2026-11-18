import config from '../../../app.config';
import { APP_ORIENTATION, APP_SCHEME } from './appMeta';

test('locks portrait orientation and the kuvka scheme', () => {
  expect(config.orientation).toBe(APP_ORIENTATION);
  expect(config.scheme).toBe(APP_SCHEME);
});

test('registers an Android intent filter for kuvka://r/*', () => {
  const filter = config.android?.intentFilters?.[0];
  expect(filter?.action).toBe('VIEW');
  expect(filter?.data).toEqual([{ scheme: 'kuvka', host: 'r', pathPrefix: '/' }]);
});

test('registers the plugins that need native setup', () => {
  const names = (config.plugins ?? []).map((p) => (Array.isArray(p) ? p[0] : p));
  expect(names).toEqual(
    expect.arrayContaining(['expo-router', 'expo-secure-store', 'expo-dev-client']),
  );
});

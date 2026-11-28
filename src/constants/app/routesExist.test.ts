import { existsSync } from 'node:fs';
import path from 'node:path';

import { ROUTE_NAMES, ROUTE_PATHS } from './routes.ts';

const APP_DIR = path.resolve(__dirname, '..', '..', 'app');

// Ubah path expo-router menjadi kandidat file (.tsx atau folder/index.tsx).
function hasRouteFile(routePath: string): boolean {
  if (routePath === '/') {
    return existsSync(path.join(APP_DIR, 'index.tsx'));
  }
  const clean = routePath.replace(/^\/+/, '');
  return (
    existsSync(path.join(APP_DIR, `${clean}.tsx`)) ||
    existsSync(path.join(APP_DIR, clean, 'index.tsx'))
  );
}

describe('ROUTE_PATHS file existence', () => {
  it('memiliki berkas rute di src/app untuk seluruh 24 ROUTE_NAMES', () => {
    const missing = ROUTE_NAMES.filter((name) => !hasRouteFile(ROUTE_PATHS[name]));
    expect(missing).toEqual([]);
  });
});

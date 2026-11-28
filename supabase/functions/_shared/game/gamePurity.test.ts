import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const FORBIDDEN_IMPORTS = /\bfrom\s+['"](react|react-native|@supabase|expo|deno|node:)/;

describe('@game module purity', () => {
  it('contains no React, React Native, Supabase, Expo, or Deno imports in production files', () => {
    const dir = __dirname;
    const files = readdirSync(dir).filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'));
    const offenders: string[] = [];

    for (const file of files) {
      const source = readFileSync(path.join(dir, file), 'utf8');
      if (FORBIDDEN_IMPORTS.test(source)) {
        offenders.push(file);
      }
    }

    expect(offenders).toEqual([]);
  });
});

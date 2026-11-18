import { readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..', '..', '..');

test('runs lint-staged, typecheck and the full suite before every commit', () => {
  const hook = readFileSync(path.join(ROOT, '.husky', 'pre-commit'), 'utf8');
  expect(hook).toContain('lint-staged');
  expect(hook).toContain('npm run typecheck');
  expect(hook).toContain('npm test');
});

test('declares the five required npm scripts from CLAUDE.md 14', () => {
  const { scripts } = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
    scripts: Record<string, string>;
  };
  for (const name of ['typecheck', 'test', 'lint', 'format', 'optimize-assets']) {
    expect(scripts[name]).toBeTruthy();
  }
  expect(scripts['reset-project']).toBeUndefined();
});

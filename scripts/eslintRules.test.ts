import path from 'node:path';

import { ESLint } from 'eslint';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const config = require('../eslint.config.js');

const ROOT = path.resolve(__dirname, '..');

// Jalankan ESLint pada cuplikan kode seolah berada di berkas produksi, kembalikan id aturan. O(1)
async function lintSnippet(code: string): Promise<string[]> {
  const eslint = new ESLint({ cwd: ROOT, overrideConfigFile: true, overrideConfig: config });
  const [result] = await eslint.lintText(code, {
    filePath: path.join(ROOT, 'src/probe/Probe.tsx'),
  });
  return (result?.messages ?? []).map((m) => m.ruleId ?? '');
}

test('flags inline styles', async () => {
  const rules = await lintSnippet('export const A = () => <View style={{ flex: 1 }} />;\n');
  expect(rules).toContain('no-restricted-syntax');
});

test('flags console.log', async () => {
  expect(await lintSnippet("console.log('x');\n")).toContain('no-console');
});

test('flags any', async () => {
  expect(await lintSnippet('export const a: any = 1;\n')).toContain(
    '@typescript-eslint/no-explicit-any',
  );
});

test('flags ts-ignore', async () => {
  const rules = await lintSnippet('// @ts-ignore\nexport const a: number = "x";\n');
  expect(rules).toContain('@typescript-eslint/ban-ts-comment');
});

test('flags deep relative imports', async () => {
  expect(await lintSnippet("import { a } from '../../../a';\nexport const b = a;\n")).toContain(
    'no-restricted-imports',
  );
});

test('accepts clean code', async () => {
  const rules = await lintSnippet('export const a = 1;\n');
  expect(rules.filter((r) => r !== 'prettier/prettier')).toEqual([]);
});

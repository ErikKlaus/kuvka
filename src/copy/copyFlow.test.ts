/// <reference types="node" />
import assert from 'node:assert';

import { COPY_FLOW } from './copyFlow';

test('keeps flow copy within the language rules', () => {
  // Kumpulkan semua string dan fungsi dari pohon teks beserta jalurnya.
  function walk(node: unknown, path: string, out: { path: string; value: unknown }[]): void {
    if (typeof node === 'string' || typeof node === 'function') {
      out.push({ path, value: node });
      return;
    }
    if (node !== null && typeof node === 'object') {
      for (const [key, child] of Object.entries(node)) walk(child, `${path}.${key}`, out);
    }
  }

  const entries: { path: string; value: unknown }[] = [];
  walk(COPY_FLOW, 'COPY_FLOW', entries);

  // Panggil fungsi dinamis dengan argumen contoh dan kembalikan hasilnya.
  function sample(fn: (...args: never[]) => unknown, path: string): unknown {
    const args: unknown[] = path.includes('namesList')
      ? [['Dimas', 'Mochi']]
      : Array.from({ length: fn.length }, (_, i) => (i === 0 ? 'Dimas' : 3));
    return (fn as (...a: unknown[]) => unknown)(...args);
  }

  let stringCount = 0;
  for (const { path, value } of entries) {
    if (typeof value === 'function') {
      const fn = value as (...args: never[]) => unknown;
      const argsByName = path.endsWith('.label') ? [3, 10] : undefined;
      const result = argsByName
        ? (fn as (...a: unknown[]) => unknown)(...argsByName)
        : sample(fn, path);
      assert.strictEqual(typeof result, 'string', `${path} harus mengembalikan string`);
      assert.ok(!/\b(Anda|lo|gue)\b/i.test(result as string), `${path} memuat sapaan terlarang`);
      continue;
    }
    stringCount += 1;
    const text = value as string;
    assert.ok(!/\b(Anda|lo|gue)\b/i.test(text), `${path} memuat sapaan terlarang`);
    assert.ok(!/ruangan/i.test(text), `${path} memakai "ruangan" alih-alih Room`);
    if (path.includes('.buttons.')) {
      assert.ok(text.split(/\s+/).length <= 3, `${path} lebih dari 3 kata`);
    }
  }

  assert.strictEqual(COPY_FLOW.round.label(3, 10), 'Round 3/10');
  assert.strictEqual(COPY_FLOW.round.gainedPoints(180), '+180 pts');
  assert.strictEqual(COPY_FLOW.results.finalScore(1250), '1.250 pts');
  assert.ok(stringCount > 100);
});

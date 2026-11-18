import assert from 'node:assert';

import { COPY_STATES, ERROR_CODES } from './copyStates';

test('keeps state copy within the language rules', () => {
  // Kumpulkan semua string, termasuk hasil pemanggilan fungsi dengan argumen contoh.
  const collect = (value: unknown, out: string[]): void => {
    if (typeof value === 'string') out.push(value);
    else if (typeof value === 'function') {
      const fn = value as (...args: unknown[]) => unknown;
      for (const args of [
        [1, 2, 3],
        ['a', 'b', 'c'],
        [['A', 'B'], 2, 3],
        [null, 'q'],
      ]) {
        try {
          collect(fn(...args), out);
        } catch {
          // argumen contoh tidak cocok; lewati
        }
      }
    } else if (value !== null && typeof value === 'object') {
      for (const v of Object.values(value)) collect(v, out);
    }
  };

  const all: string[] = [];
  collect(COPY_STATES, all);
  assert.ok(all.length > 150);

  // Tanpa kata ganti terlarang.
  for (const s of all) assert.ok(!/\b(anda|lo|gue)\b/i.test(s), `terlarang: ${s}`);

  // Peta kode galat lengkap dan tak ada kunci kosong.
  for (const code of ERROR_CODES) {
    assert.ok(COPY_STATES.errorCodeToCopy[code].length > 0, `kosong: ${code}`);
  }
  assert.strictEqual(Object.keys(COPY_STATES.errorCodeToCopy).length, ERROR_CODES.length);

  // Tanpa kartu PWA.
  for (const s of all) assert.ok(!/pasang kuvka|layar utama/i.test(s), `PWA: ${s}`);
  assert.ok(!('install' in COPY_STATES.settings));

  // Dialog destruktif punya aksi aman sebagai primary.
  for (const d of Object.values(COPY_STATES.confirmations)) {
    assert.strictEqual(d.primary, 'safe');
    assert.ok(d.safe.length > 0 && d.destructive.length > 0);
  }
});

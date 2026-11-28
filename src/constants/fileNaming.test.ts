import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..', '..');
const SCAN_DIRS = ['src', 'supabase'];
const SKIPPED_NAMES = new Set(['node_modules', '.expo', '.temp']);

const COMPONENT_FILE = /^[A-Z][A-Za-z0-9]*(\.styles|\.test)?\.tsx?$/;
const CAMEL_FILE = /^[a-z][A-Za-z0-9]*(\.test)?\.(ts|json)$/;
const MIGRATION_FILE = /^\d{14}_[a-z]+(_[a-z0-9]+)+\.sql$/;
const SQL_SEED_FILE = /^[a-z][a-z0-9_]*\.sql$/;
const ROUTE_FILE = /^(_layout|index|\+[a-z-]+|\[[a-z]+\]|[a-z][a-z0-9-]*)\.tsx$/;
const BANNED_NAME = /(utils\d|^New[A-Z]|^final\.|^temp|^copy2)/i;

// Kumpulkan semua berkas di bawah folder, melewati folder bawaan alat. O(n) untuk n berkas
function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    if (SKIPPED_NAMES.has(name)) return [];
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

// Periksa satu nama berkas terhadap tabel penamaan CLAUDE.md bagian 9.3. O(1)
function isValidFileName(relativePath: string): boolean {
  const normalized = relativePath.split(path.sep).join('/');
  const name = path.posix.basename(normalized);
  if (BANNED_NAME.test(name)) return false;
  if (normalized.startsWith('src/app/')) return ROUTE_FILE.test(name);
  if (normalized === 'supabase/config.toml') return true;
  if (normalized.startsWith('supabase/migrations/')) return MIGRATION_FILE.test(name);
  if (normalized.startsWith('supabase/seed/')) return SQL_SEED_FILE.test(name);
  if (/\.tsx$/.test(name) || /\.styles\.ts$/.test(name)) return COMPONENT_FILE.test(name);
  if (/^use[A-Z]/.test(name)) return CAMEL_FILE.test(name);
  return CAMEL_FILE.test(name) || /^index\.ts$/.test(name);
}

test('rejects file names that break the naming table', () => {
  expect(isValidFileName('src/components/utils2.ts')).toBe(false);
  expect(isValidFileName('src/screens/NewLobby.tsx')).toBe(false);
  expect(isValidFileName('src/components/AnswerCard/final.styles.ts')).toBe(false);
  expect(isValidFileName('supabase/migrations/add_room.sql')).toBe(false);
});

test('accepts file names that follow the naming table', () => {
  expect(isValidFileName('src/components/AnswerCard/AnswerCard.tsx')).toBe(true);
  expect(isValidFileName('src/components/AnswerCard/AnswerCard.styles.ts')).toBe(true);
  expect(isValidFileName('src/hooks/useCountdown.ts')).toBe(true);
  expect(isValidFileName('src/constants/app/roomService.test.ts')).toBe(true);
  expect(isValidFileName('supabase/migrations/20261112090000_add_room_settings.sql')).toBe(true);
  expect(isValidFileName('src/app/_layout.tsx')).toBe(true);
});

test('keeps every file under src and supabase on the naming table', () => {
  const offenders = SCAN_DIRS.flatMap((dir) => listFiles(path.join(ROOT, dir)))
    .map((file) => path.relative(ROOT, file))
    .filter((file) => !isValidFileName(file));
  expect(offenders).toEqual([]);
});

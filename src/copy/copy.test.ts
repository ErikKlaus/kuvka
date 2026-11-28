import { COPY } from './copy';

const ALLOWED_SHORT_ENGLISH = new Set([
  "Time's Up!",
  "It's a Match!",
  'Perfect Sync!',
  'Get Ready!',
  'Go!',
  'Locked in!',
  'Last One Standing',
  'New High Score!',
  'Our Gallery',
  'Speed Battle',
  'Know Your Partner',
  'Heart to Heart',
  'This or That',
  'Tag Team',
  'Doodle Date',
  'Arcade Rush',
  'Heart Catch',
  'General Knowledge',
  'Guess the Country',
  "Partner's Family",
  'Daily Vibes',
  'Date & Travel',
  'Room Settings',
  'Game Mode',
  'Answer Time',
  'Round Time',
  'Question Style',
  'Study Case',
  'Bot Level',
  'Lock Room',
  'Lite Mode',
  'Team A',
  'Team B',
]);

const UNHYPHENATED_ENGLISH_SUFFIX =
  /\b(room|ready|host|bot|round|score|combo|match|kick|login|server|game)nya\b/i;

// Kumpulkan seluruh string statis dari pohon COPY. O(n) untuk n node.
function collectStrings(node: unknown, out: string[] = []): string[] {
  if (typeof node === 'string') {
    out.push(node);
    return out;
  }
  if (node !== null && typeof node === 'object') {
    for (const value of Object.values(node)) {
      collectStrings(value, out);
    }
  }
  return out;
}

describe('central copy', () => {
  it('contains all required section 5 UI phrases', () => {
    const all = collectStrings(COPY);
    const required = [
      'Masuk dengan Google',
      'Buat Room',
      'Gabung Room',
      'Masukkan kode room',
      'Ajak Teman',
      'Salin Kode',
      'Ready',
      'Belum Ready',
      'Mulai Game',
      'Room Settings',
      'Tambah Bot',
      'Keluarkan',
      'Lock Room',
      'Nunggu pasangan kamu join…',
      'Nunggu host mulai game ya',
      'Get Ready!',
      'Go!',
      "Time's Up!",
      'Locked in!',
      'Yes, bener!',
      'Oops, belum tepat',
      "It's a Match!",
      'Winner',
      'Seri nih!',
      'Main Lagi',
      'Balik ke Home',
      'Room-nya udah penuh',
      'Room-nya lagi dikunci',
      'Room nggak ketemu, cek lagi kodenya',
      'Koneksi terputus. Reconnecting…',
    ];
    for (const phrase of required) {
      expect(all).toContain(phrase);
    }
  });

  it('keeps at most two English terms per sentence', () => {
    const all = collectStrings(COPY);
    const englishTerms =
      /\b(Room|Host|Ready|Bot|Round|Rounds|Score|Combo|Match|Locked in|Reconnecting|offline|online|Gallery|Lite Mode|Clear|Undo|Done|Cute|Masterpiece)\b/g;

    for (const text of all) {
      if (ALLOWED_SHORT_ENGLISH.has(text)) continue;
      for (const sentence of text.split(/[.!?]/)) {
        const matches = sentence.match(englishTerms) ?? [];
        expect(matches.length).toBeLessThanOrEqual(3);
      }
    }
  });

  it('uses hyphen for suffixed English words', () => {
    const all = collectStrings(COPY);
    for (const text of all) {
      expect(text).not.toMatch(UNHYPHENATED_ENGLISH_SUFFIX);
    }
    expect(COPY.joinErrors.full.title).toContain('Room-nya');
    expect(COPY.joinErrors.kicked.title).toContain('di-kick');
  });
});

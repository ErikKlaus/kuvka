import type { GameMode } from './gameMode.ts';
import type { CategorySlug } from './modeRules.ts';

// Kelompok kategori pada kolom categories.mode_group.
export const MODE_GROUPS = ['KEYED', 'PARTNER', 'PREFERENCE', 'DRAW'] as const;

// Tipe union kelompok kategori.
export type ModeGroup = (typeof MODE_GROUPS)[number];

// Tingkat kesulitan soal berkunci jawaban.
export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;

// Tipe union tingkat kesulitan.
export type Difficulty = (typeof DIFFICULTIES)[number];

// Gaya soal tersimpan pada kolom questions.style.
export const STORED_QUESTION_STYLES = ['QUICK', 'STUDY_CASE'] as const;

// Tipe union gaya soal tersimpan.
export type StoredQuestionStyle = (typeof STORED_QUESTION_STYLES)[number];

// Bentuk satu kategori bank soal.
export interface CategoryInfo {
  readonly slug: CategorySlug;
  readonly modeGroup: ModeGroup;
  readonly name: string;
  readonly modes: readonly GameMode[];
}

// Seluruh kategori bank soal dengan mode pemakainya.
export const CATEGORIES: readonly CategoryInfo[] = [
  {
    slug: 'general-knowledge',
    modeGroup: 'KEYED',
    name: 'General Knowledge',
    modes: ['SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM'],
  },
  {
    slug: 'guess-the-country',
    modeGroup: 'KEYED',
    name: 'Guess the Country',
    modes: ['SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM'],
  },
  {
    slug: 'relationship',
    modeGroup: 'PARTNER',
    name: 'Relationship',
    modes: ['KNOW_YOUR_PARTNER', 'HEART_TO_HEART'],
  },
  {
    slug: 'partners-family',
    modeGroup: 'PARTNER',
    name: "Partner's Family",
    modes: ['KNOW_YOUR_PARTNER'],
  },
  {
    slug: 'daily-vibes',
    modeGroup: 'PREFERENCE',
    name: 'Daily Vibes',
    modes: ['THIS_OR_THAT'],
  },
  {
    slug: 'date-travel',
    modeGroup: 'PREFERENCE',
    name: 'Date & Travel',
    modes: ['THIS_OR_THAT'],
  },
  { slug: 'animals', modeGroup: 'DRAW', name: 'Animals', modes: ['DOODLE_DATE'] },
  { slug: 'plants', modeGroup: 'DRAW', name: 'Plants', modes: ['DOODLE_DATE'] },
  { slug: 'objects', modeGroup: 'DRAW', name: 'Objects', modes: ['DOODLE_DATE'] },
];

// Jumlah soal minimum per kategori pada seed.
export const MIN_QUESTIONS_PER_CATEGORY = 60;

// Jumlah Study Case minimum per kategori, separuh dari total.
export const MIN_STUDY_CASE_PER_CATEGORY = MIN_QUESTIONS_PER_CATEGORY / 2;

// Jumlah opsi per kelompok kategori, 0 untuk tema gambar.
export const CHOICE_COUNT_BY_GROUP: Readonly<Record<ModeGroup, number>> = {
  KEYED: 4,
  PARTNER: 4,
  PREFERENCE: 2,
  DRAW: 0,
};

// Penanda subjek pada templat soal pasangan.
export const SUBJECT_PLACEHOLDER = '{subject}';

// Kata pengganti penanda untuk sudut pandang subjek, kunci copy bukan teks.
export const SUBJECT_SELF_COPY_KEY = 'SUBJECT_SELF';

// Mencari kategori menurut slug. O(n) untuk n kategori.
export function findCategory(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

// Daftar slug kategori yang dipakai mode. O(n) untuk n kategori.
export function categoriesForMode(mode: GameMode): readonly CategorySlug[] {
  return CATEGORIES.filter((category) => category.modes.includes(mode)).map((c) => c.slug);
}

// Mengisi penanda subjek pada templat dengan teks pengganti.
export function fillSubject(template: string, subject: string): string {
  return template.split(SUBJECT_PLACEHOLDER).join(subject);
}

// Templat kategori PARTNER harus memuat penanda subjek.
export function hasSubjectPlaceholder(template: string): boolean {
  return template.includes(SUBJECT_PLACEHOLDER);
}

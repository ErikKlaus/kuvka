// Ukuran target sentuh minimal dalam dp.
export const MIN_TOUCH_TARGET_DP = 48;

// Jarak minimal antaropsi dalam dp.
export const MIN_OPTION_SPACING_DP = 12;

// Rasio kontras minimal WCAG 2.1 AA untuk teks normal dan besar.
export const CONTRAST_RATIO = {
  normalText: 4.5,
  largeText: 3,
} as const;

// Peran aksesibilitas per jenis komponen.
export const ACCESSIBILITY_ROLES = {
  button: 'button',
  header: 'header',
  alert: 'alert',
  status: 'status',
  switch: 'switch',
  tab: 'tab',
  image: 'image',
  text: 'text',
} as const;

// Tipe jenis komponen beraksesibilitas.
export type AccessibilityKind = keyof typeof ACCESSIBILITY_ROLES;

// Skala fon sistem maksimum yang dihormati.
export const MAX_FONT_SIZE_MULTIPLIER = 1.3;

// Urutan baca kartu soal untuk pembaca layar.
export const QUESTION_READING_ORDER = ['context', 'question', 'choices'] as const;

// Nilai accessibilityLiveRegion per peran pesan otomatis.
export const LIVE_REGIONS = {
  status: 'polite',
  alert: 'assertive',
} as const;

// Durasi pengumuman pembaca layar dalam milidetik.
export const ANNOUNCEMENT_DURATION_MS = {
  status: 3000,
  alert: 5000,
} as const;

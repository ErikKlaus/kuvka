// Skala durasi umum dalam milidetik, rentang 150 sampai 250 untuk interaksi
export const Duration = {
  instant: 0,
  fastest: 100,
  fast: 150,
  base: 200,
  slow: 250,
  slower: 350,
  slowest: 500,
} as const;

// Nama kunci skala durasi
export type DurationKey = keyof typeof Duration;

// Hitung mundur 3, 2, 1, Go
export const COUNTDOWN_STEP_MS = 1000;
export const COUNTDOWN_NUMBER_POP_MS = 400;
export const COUNTDOWN_GO_MS = 600;

// Waktu layar hasil ronde per jenis mode, sumber CLAUDE.md bagian 4
export const REVEAL_DEFAULT_MS = 3000;
export const REVEAL_PARTNER_MS = 5000;
export const REVEAL_STUDY_CASE_MS = 8000;
export const DOODLE_REVEAL_MS = 8000;

// Waktu baca Study Case sebelum opsi aktif
export const READING_TIME_MS = 6000;
export const READING_BANNER_EXIT_MS = 200;

// Pembukaan jawaban dan pemilihan kartu
export const ANSWER_OPEN_MS = 200;
export const ANSWER_SELECT_MS = 250;
export const ANSWER_REVEAL_MS = 250;
export const ANSWER_SHAKE_MS = 300;
export const ANSWER_DIM_MS = 200;

// Pengatur waktu: angka diperbarui satu kali per detik
export const TIMER_TICK_MS = 1000;
export const TIMER_NUMBER_TICK_MS = 150;

// Lapisan mengambang
export const TOAST_ENTER_MS = 200;
export const TOAST_EXIT_MS = 150;
export const TOAST_VISIBLE_MS = 2500;
export const BANNER_ENTER_MS = 250;
export const BANNER_EXIT_MS = 200;
export const SHEET_ENTER_MS = 250;
export const SHEET_EXIT_MS = 200;
export const DIALOG_ENTER_MS = 200;
export const DIALOG_EXIT_MS = 150;

// Layar pembuka dan transisi antarlayar
export const SPLASH_MS = 600;
export const SCREEN_PUSH_MS = 250;
export const SCREEN_MODAL_MS = 250;
export const SCREEN_FADE_MS = 200;
export const SCREEN_HERO_MS = 250;

// Gerak berulang atau perayaan
export const SKELETON_SHIMMER_MS = 1200;
export const LOADING_DOTS_MS = 900;
export const EMPTY_SLOT_PULSE_MS = 1600;
export const CONFETTI_MS = 1600;
export const CONFETTI_MAX_PARTICLES = 24;
export const MATCH_HEART_PULSE_MS = 600;
export const SCORE_COUNT_UP_MS = 600;

// Maskot: kedipan dan ayunan dengan jeda minimal 3 detik
export const MASCOT_BLINK_MS = 150;
export const MASCOT_SWAY_MS = 2400;
export const MASCOT_MIN_GAP_MS = 3000;

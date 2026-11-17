import {
  ANSWER_DIM_MS,
  ANSWER_OPEN_MS,
  ANSWER_REVEAL_MS,
  ANSWER_SELECT_MS,
  ANSWER_SHAKE_MS,
  BANNER_ENTER_MS,
  BANNER_EXIT_MS,
  CONFETTI_MS,
  DIALOG_ENTER_MS,
  DIALOG_EXIT_MS,
  Duration,
  EMPTY_SLOT_PULSE_MS,
  LOADING_DOTS_MS,
  MASCOT_BLINK_MS,
  MASCOT_SWAY_MS,
  MATCH_HEART_PULSE_MS,
  READING_BANNER_EXIT_MS,
  SCORE_COUNT_UP_MS,
  SHEET_ENTER_MS,
  SHEET_EXIT_MS,
  SKELETON_SHIMMER_MS,
  TIMER_NUMBER_TICK_MS,
  TOAST_ENTER_MS,
  TOAST_EXIT_MS,
} from './durations';
import { Easing } from './easings';
import { Spring } from './springs';
import type { MotionPreset } from './types';

// Skala tekan kartu dan tombol sesuai CLAUDE.md bagian 10.5
export const PRESS_SCALE = 0.97;

// Jarak geser tombol saat ditekan, setara tinggi bayangan padat 5 px
export const BUTTON_PRESS_TRANSLATE_Y = 5;

// Jarak masuk toast, banner, dan sheet dalam piksel
export const TOAST_OFFSET_Y = 24;
export const BANNER_OFFSET_Y = 48;
export const SHEET_OFFSET_Y = 480;

// Amplitudo goyang lembut jawaban belum tepat dalam piksel
export const SHAKE_AMPLITUDE = 6;

// Preset tekan generik yang dipakai ulang banyak komponen
const PRESS: MotionPreset = {
  group: 'feedback',
  from: { scale: 1 },
  to: { scale: PRESS_SCALE },
  duration: Duration.fast,
  easing: Easing.standard,
};

// Tombol utama: tekan, lepas, dan titik pemuatan
export const PrimaryButton = {
  press: {
    group: 'feedback',
    from: { scale: 1, translateY: 0 },
    to: { scale: PRESS_SCALE, translateY: BUTTON_PRESS_TRANSLATE_Y },
    duration: Duration.fast,
    easing: Easing.standard,
  },
  release: {
    group: 'feedback',
    from: { scale: PRESS_SCALE, translateY: BUTTON_PRESS_TRANSLATE_Y },
    to: { scale: 1, translateY: 0 },
    duration: Duration.fast,
    spring: Spring.press,
  },
  loadingDots: {
    group: 'loop',
    from: { opacity: 0.3, translateY: 0 },
    to: { opacity: 1, translateY: -3 },
    duration: LOADING_DOTS_MS,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
} as const satisfies Record<string, MotionPreset>;

// Kartu jawaban: tekan, buka, pilih memantul, benar, goyang lembut, redup
export const AnswerCard = {
  press: PRESS,
  open: {
    group: 'feedback',
    from: { opacity: 0, translateY: 12 },
    to: { opacity: 1, translateY: 0 },
    duration: ANSWER_OPEN_MS,
    easing: Easing.enter,
  },
  selectBounce: {
    group: 'bounce',
    from: { scale: PRESS_SCALE },
    to: { scale: 1 },
    duration: ANSWER_SELECT_MS,
    spring: Spring.bouncy,
  },
  correctReveal: {
    group: 'bounce',
    duration: ANSWER_REVEAL_MS,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1 } },
      { at: 0.5, values: { scale: 1.04 } },
      { at: 1, values: { scale: 1 } },
    ],
  },
  wrongShake: {
    group: 'bounce',
    duration: ANSWER_SHAKE_MS,
    easing: Easing.standard,
    keyframes: [
      { at: 0, values: { translateX: 0 } },
      { at: 0.25, values: { translateX: -SHAKE_AMPLITUDE } },
      { at: 0.5, values: { translateX: SHAKE_AMPLITUDE / 2 } },
      { at: 0.75, values: { translateX: -SHAKE_AMPLITUDE / 3 } },
      { at: 1, values: { translateX: 0 } },
    ],
  },
  dimOthers: {
    group: 'feedback',
    from: { opacity: 1 },
    to: { opacity: 0.5 },
    duration: ANSWER_DIM_MS,
    easing: Easing.standard,
  },
  readingUndim: {
    group: 'feedback',
    from: { opacity: 0.5 },
    to: { opacity: 1 },
    duration: Duration.slow,
    easing: Easing.enter,
  },
} as const satisfies Record<string, MotionPreset>;

// Kartu This or That: tekan, pilih, yang tidak dipilih meredup
export const ThisOrThatCard = {
  press: PRESS,
  pick: {
    group: 'bounce',
    from: { scale: PRESS_SCALE },
    to: { scale: 1 },
    duration: ANSWER_SELECT_MS,
    spring: Spring.pop,
  },
  unpicked: {
    group: 'feedback',
    from: { opacity: 1, scale: 1 },
    to: { opacity: 0.5, scale: PRESS_SCALE },
    duration: ANSWER_DIM_MS,
    easing: Easing.standard,
  },
} as const satisfies Record<string, MotionPreset>;

// Kartu mode di beranda dan lobi
export const ModeCard = {
  press: PRESS,
  select: {
    group: 'bounce',
    from: { scale: PRESS_SCALE },
    to: { scale: 1 },
    duration: Duration.slow,
    spring: Spring.bouncy,
  },
  enter: {
    group: 'feedback',
    from: { opacity: 0, translateY: 16 },
    to: { opacity: 1, translateY: 0 },
    duration: Duration.slow,
    easing: Easing.enter,
  },
} as const satisfies Record<string, MotionPreset>;

// Kontrol segmented: thumb meluncur lewat translateX berbasis spring
export const SegmentedControl = {
  thumbSlide: { group: 'feedback', duration: Duration.base, spring: Spring.snappy },
  labelFade: {
    group: 'feedback',
    from: { opacity: 0.6 },
    to: { opacity: 1 },
    duration: Duration.fast,
    easing: Easing.standard,
  },
} as const satisfies Record<string, MotionPreset>;

// Switch: knob meluncur dan melebar sedikit saat ditekan
export const Switch = {
  knobSlide: { group: 'feedback', duration: Duration.base, spring: Spring.snappy },
  knobPress: {
    group: 'feedback',
    from: { scaleX: 1 },
    to: { scaleX: 1.1 },
    duration: Duration.fast,
    easing: Easing.standard,
  },
} as const satisfies Record<string, MotionPreset>;

// Chip: muncul memantul dan tekan
export const Chip = {
  pop: {
    group: 'bounce',
    from: { scale: 0.8, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.base,
    spring: Spring.pop,
  },
  press: PRESS,
} as const satisfies Record<string, MotionPreset>;

// Slot pemain di lobi: join memantul, keluar, slot kosong berdenyut
export const PlayerSlot = {
  joinPop: {
    group: 'bounce',
    from: { scale: 0.6, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.slow,
    spring: Spring.pop,
  },
  leave: {
    group: 'feedback',
    from: { scale: 1, opacity: 1 },
    to: { scale: 0.9, opacity: 0 },
    duration: Duration.fast,
    easing: Easing.exit,
  },
  emptyPulse: {
    group: 'loop',
    from: { opacity: 0.55 },
    to: { opacity: 1 },
    duration: EMPTY_SLOT_PULSE_MS,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
} as const satisfies Record<string, MotionPreset>;

// Nyawa Survival: hati hilang dan bertambah
export const Lives = {
  heartLose: {
    group: 'bounce',
    duration: Duration.slow,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1, opacity: 1 } },
      { at: 0.4, values: { scale: 1.2, opacity: 1 } },
      { at: 1, values: { scale: 0.6, opacity: 0.3 } },
    ],
  },
  heartGain: {
    group: 'bounce',
    from: { scale: 0.6, opacity: 0.3 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.slow,
    spring: Spring.bouncy,
  },
} as const satisfies Record<string, MotionPreset>;

// Skor: hitung naik dan sentakan angka
export const ScoreCounter = {
  countUp: {
    group: 'counter',
    duration: SCORE_COUNT_UP_MS,
    easing: Easing.enter,
  },
  bump: {
    group: 'bounce',
    duration: Duration.slow,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1 } },
      { at: 0.4, values: { scale: 1.15 } },
      { at: 1, values: { scale: 1 } },
    ],
  },
} as const satisfies Record<string, MotionPreset>;

// Bilah waktu: satu animasi scaleX linear, durasi diisi saat dipakai sesuai durasi ronde
export const TimerBar = {
  run: {
    group: 'timer',
    from: { scaleX: 1 },
    to: { scaleX: 0 },
    duration: 0,
    easing: Easing.linear,
  },
  urgentPulse: {
    group: 'timer',
    from: { opacity: 1 },
    to: { opacity: 0.7 },
    duration: Duration.base,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
} as const satisfies Record<string, MotionPreset>;

// Angka sisa waktu: denyut kecil tiap detik
export const TimerNumber = {
  tick: {
    group: 'timer',
    from: { scale: 1.12, opacity: 0.8 },
    to: { scale: 1, opacity: 1 },
    duration: TIMER_NUMBER_TICK_MS,
    easing: Easing.enter,
  },
} as const satisfies Record<string, MotionPreset>;

// Spanduk waktu baca Study Case
export const ReadingBanner = {
  enter: {
    group: 'feedback',
    from: { opacity: 0, translateY: -12 },
    to: { opacity: 1, translateY: 0 },
    duration: Duration.slow,
    easing: Easing.enter,
  },
  exit: {
    group: 'feedback',
    from: { opacity: 1, translateY: 0 },
    to: { opacity: 0, translateY: -8 },
    duration: READING_BANNER_EXIT_MS,
    easing: Easing.exit,
  },
} as const satisfies Record<string, MotionPreset>;

// Lencana Locked in muncul memantul
export const LockedInBadge = {
  pop: {
    group: 'bounce',
    from: { scale: 0.5, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.base,
    spring: Spring.pop,
  },
} as const satisfies Record<string, MotionPreset>;

// Indikator langkah Heart to Heart
export const StepIndicator = {
  activate: {
    group: 'feedback',
    from: { scale: 0.85, opacity: 0.6 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.base,
    spring: Spring.snappy,
  },
  complete: {
    group: 'bounce',
    duration: Duration.slow,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1 } },
      { at: 0.5, values: { scale: 1.2 } },
      { at: 1, values: { scale: 1 } },
    ],
  },
} as const satisfies Record<string, MotionPreset>;

// Kartu perbandingan: hati match berdenyut, baris masuk
export const ComparisonCard = {
  matchHeartPulse: {
    group: 'bounce',
    duration: MATCH_HEART_PULSE_MS,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1 } },
      { at: 0.3, values: { scale: 1.25 } },
      { at: 0.6, values: { scale: 0.95 } },
      { at: 1, values: { scale: 1 } },
    ],
  },
  rowEnter: {
    group: 'feedback',
    from: { opacity: 0, translateY: 12 },
    to: { opacity: 1, translateY: 0 },
    duration: Duration.slow,
    easing: Easing.enter,
  },
} as const satisfies Record<string, MotionPreset>;

// Swatch warna Doodle Date: cincin terpilih muncul
export const ColorSwatch = {
  ringSelect: {
    group: 'feedback',
    from: { scale: 0.8, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    duration: Duration.base,
    spring: Spring.snappy,
  },
} as const satisfies Record<string, MotionPreset>;

// Tombol kuas Doodle Date
export const BrushButton = {
  press: PRESS,
  select: {
    group: 'bounce',
    from: { scale: 0.9 },
    to: { scale: 1 },
    duration: Duration.base,
    spring: Spring.pop,
  },
} as const satisfies Record<string, MotionPreset>;

// Pil reaksi: tekan dan melayang naik saat terkirim
export const ReactionPill = {
  press: PRESS,
  send: {
    group: 'bounce',
    from: { scale: 1, translateY: 0, opacity: 1 },
    to: { scale: 1.3, translateY: -20, opacity: 0 },
    duration: Duration.slower,
    easing: Easing.exit,
  },
} as const satisfies Record<string, MotionPreset>;

// HUD arcade: masuk dan sentakan skor
export const ArcadeHud = {
  enter: {
    group: 'feedback',
    from: { opacity: 0, translateY: -8 },
    to: { opacity: 1, translateY: 0 },
    duration: Duration.base,
    easing: Easing.enter,
  },
  scoreBump: {
    group: 'bounce',
    duration: Duration.fast,
    easing: Easing.bounceSoft,
    keyframes: [
      { at: 0, values: { scale: 1 } },
      { at: 0.5, values: { scale: 1.1 } },
      { at: 1, values: { scale: 1 } },
    ],
  },
} as const satisfies Record<string, MotionPreset>;

// Toast: naik masuk dan turun keluar
export const Toast = {
  enter: {
    group: 'overlay',
    from: { opacity: 0, translateY: TOAST_OFFSET_Y },
    to: { opacity: 1, translateY: 0 },
    duration: TOAST_ENTER_MS,
    easing: Easing.enter,
  },
  exit: {
    group: 'overlay',
    from: { opacity: 1, translateY: 0 },
    to: { opacity: 0, translateY: TOAST_OFFSET_Y },
    duration: TOAST_EXIT_MS,
    easing: Easing.exit,
  },
} as const satisfies Record<string, MotionPreset>;

// Banner: geser dari atas
export const Banner = {
  slideIn: {
    group: 'overlay',
    from: { opacity: 0, translateY: -BANNER_OFFSET_Y },
    to: { opacity: 1, translateY: 0 },
    duration: BANNER_ENTER_MS,
    easing: Easing.enter,
  },
  slideOut: {
    group: 'overlay',
    from: { opacity: 1, translateY: 0 },
    to: { opacity: 0, translateY: -BANNER_OFFSET_Y },
    duration: BANNER_EXIT_MS,
    easing: Easing.exit,
  },
} as const satisfies Record<string, MotionPreset>;

// Bottom sheet: buka berbasis spring, tutup, dan tirai latar
export const BottomSheet = {
  open: {
    group: 'overlay',
    from: { translateY: SHEET_OFFSET_Y },
    to: { translateY: 0 },
    duration: SHEET_ENTER_MS,
    spring: Spring.sheet,
  },
  close: {
    group: 'overlay',
    from: { translateY: 0 },
    to: { translateY: SHEET_OFFSET_Y },
    duration: SHEET_EXIT_MS,
    easing: Easing.exit,
  },
  scrimIn: {
    group: 'overlay',
    from: { opacity: 0 },
    to: { opacity: 1 },
    duration: SHEET_ENTER_MS,
    easing: Easing.standard,
  },
} as const satisfies Record<string, MotionPreset>;

// Dialog: skala dan pudar
export const Dialog = {
  enter: {
    group: 'overlay',
    from: { opacity: 0, scale: 0.92 },
    to: { opacity: 1, scale: 1 },
    duration: DIALOG_ENTER_MS,
    easing: Easing.enter,
  },
  exit: {
    group: 'overlay',
    from: { opacity: 1, scale: 1 },
    to: { opacity: 0, scale: 0.96 },
    duration: DIALOG_EXIT_MS,
    easing: Easing.exit,
  },
} as const satisfies Record<string, MotionPreset>;

// Skeleton: kilau lewat opacity, tanpa gradien beranimasi
export const Skeleton = {
  shimmer: {
    group: 'loop',
    from: { opacity: 0.5 },
    to: { opacity: 1 },
    duration: SKELETON_SHIMMER_MS,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
} as const satisfies Record<string, MotionPreset>;

// Tiga titik kursor menunggu, tiap titik diberi jeda lewat stagger
export const CursorDots = {
  dot: {
    group: 'loop',
    from: { opacity: 0.3, translateY: 0 },
    to: { opacity: 1, translateY: -4 },
    duration: LOADING_DOTS_MS,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
} as const satisfies Record<string, MotionPreset>;

// Confetti: satu keping, maksimal 24 keping, mati di Lite Mode
export const Confetti = {
  piece: {
    group: 'confetti',
    from: { translateY: 0, rotate: 0, opacity: 1 },
    to: { translateY: 320, rotate: 360, opacity: 0 },
    duration: CONFETTI_MS,
    easing: Easing.enter,
  },
} as const satisfies Record<string, MotionPreset>;

// Maskot: kedip, ayun, menyapa, semuanya mati di Lite Mode
export const Mascot = {
  blink: {
    group: 'mascot',
    duration: MASCOT_BLINK_MS,
    easing: Easing.standard,
    keyframes: [
      { at: 0, values: { scaleY: 1 } },
      { at: 0.5, values: { scaleY: 0.1 } },
      { at: 1, values: { scaleY: 1 } },
    ],
  },
  sway: {
    group: 'mascot',
    from: { rotate: -2 },
    to: { rotate: 2 },
    duration: MASCOT_SWAY_MS,
    easing: Easing.standard,
    repeat: -1,
    reverse: true,
  },
  greet: {
    group: 'mascot',
    from: { translateY: 24, opacity: 0 },
    to: { translateY: 0, opacity: 1 },
    duration: Duration.slower,
    spring: Spring.bouncy,
  },
} as const satisfies Record<string, MotionPreset>;

// Seluruh kelompok preset komponen untuk iterasi dan uji
export const ComponentPresets = {
  PrimaryButton,
  AnswerCard,
  ThisOrThatCard,
  ModeCard,
  SegmentedControl,
  Switch,
  Chip,
  PlayerSlot,
  Lives,
  ScoreCounter,
  TimerBar,
  TimerNumber,
  ReadingBanner,
  LockedInBadge,
  StepIndicator,
  ComparisonCard,
  ColorSwatch,
  BrushButton,
  ReactionPill,
  ArcadeHud,
  Toast,
  Banner,
  BottomSheet,
  Dialog,
  Skeleton,
  CursorDots,
  Confetti,
  Mascot,
} as const;

// Daftar rata semua preset untuk validasi
export const ALL_PRESETS: readonly MotionPreset[] = Object.values(ComponentPresets).flatMap(
  (group): MotionPreset[] => Object.values(group),
);

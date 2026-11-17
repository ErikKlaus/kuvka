import { SCREEN_FADE_MS, SCREEN_HERO_MS, SCREEN_MODAL_MS, SCREEN_PUSH_MS } from './durations';
import { Easing } from './easings';
import { Spring } from './springs';
import type { MotionPreset } from './types';

// Jarak geser push dan modal sebagai rasio ukuran layar
export const PUSH_OFFSET_RATIO = 0.25;
export const MODAL_OFFSET_RATIO = 1;

// Skala awal transisi hero ke layar utama
export const HERO_SCALE_FROM = 1.04;

// Satu transisi layar dengan varian masuk, keluar, dan kurangi gerak
export type ScreenTransition = {
  readonly enter: MotionPreset;
  readonly exit: MotionPreset;
  readonly reducedMotion: MotionPreset;
};

// Varian kurangi gerak: tanpa durasi, tanpa geser
const REDUCED_FADE: MotionPreset = {
  group: 'transition',
  from: { opacity: 0 },
  to: { opacity: 1 },
  duration: 0,
};

// Transisi antarlayar, semuanya kelompok transition (mati di Lite Mode)
export const ScreenTransitions = {
  push: {
    enter: {
      group: 'transition',
      from: { translateX: PUSH_OFFSET_RATIO, opacity: 0 },
      to: { translateX: 0, opacity: 1 },
      duration: SCREEN_PUSH_MS,
      easing: Easing.enter,
    },
    exit: {
      group: 'transition',
      from: { translateX: 0, opacity: 1 },
      to: { translateX: -PUSH_OFFSET_RATIO, opacity: 0 },
      duration: SCREEN_PUSH_MS,
      easing: Easing.exit,
    },
    reducedMotion: REDUCED_FADE,
  },
  modal: {
    enter: {
      group: 'transition',
      from: { translateY: MODAL_OFFSET_RATIO },
      to: { translateY: 0 },
      duration: SCREEN_MODAL_MS,
      spring: Spring.sheet,
    },
    exit: {
      group: 'transition',
      from: { translateY: 0 },
      to: { translateY: MODAL_OFFSET_RATIO },
      duration: SCREEN_MODAL_MS,
      easing: Easing.exit,
    },
    reducedMotion: REDUCED_FADE,
  },
  sheet: {
    enter: {
      group: 'transition',
      from: { translateY: MODAL_OFFSET_RATIO, opacity: 0 },
      to: { translateY: 0, opacity: 1 },
      duration: SCREEN_MODAL_MS,
      spring: Spring.sheet,
    },
    exit: {
      group: 'transition',
      from: { translateY: 0, opacity: 1 },
      to: { translateY: MODAL_OFFSET_RATIO, opacity: 0 },
      duration: SCREEN_FADE_MS,
      easing: Easing.exit,
    },
    reducedMotion: REDUCED_FADE,
  },
  fade: {
    enter: {
      group: 'transition',
      from: { opacity: 0 },
      to: { opacity: 1 },
      duration: SCREEN_FADE_MS,
      easing: Easing.standard,
    },
    exit: {
      group: 'transition',
      from: { opacity: 1 },
      to: { opacity: 0 },
      duration: SCREEN_FADE_MS,
      easing: Easing.standard,
    },
    reducedMotion: REDUCED_FADE,
  },
  heroToMain: {
    enter: {
      group: 'transition',
      from: { opacity: 0, scale: HERO_SCALE_FROM },
      to: { opacity: 1, scale: 1 },
      duration: SCREEN_HERO_MS,
      easing: Easing.smooth,
    },
    exit: {
      group: 'transition',
      from: { opacity: 1, scale: 1 },
      to: { opacity: 0, scale: 0.96 },
      duration: SCREEN_HERO_MS,
      easing: Easing.exit,
    },
    reducedMotion: REDUCED_FADE,
  },
} as const satisfies Record<string, ScreenTransition>;

// Nama transisi layar
export type ScreenTransitionKey = keyof typeof ScreenTransitions;

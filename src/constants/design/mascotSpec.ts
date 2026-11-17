import { Palette } from '@/constants/theme';

import { ExtraColors } from './extraColors';

export const MascotName = {
  kuvi: 'kuvi',
  kavi: 'kavi',
} as const;

export type MascotNameKey = keyof typeof MascotName;
export type MascotNameValue = (typeof MascotName)[MascotNameKey];

// Warna maskot dari bagian 10.6. Kepala Kuvi lebih terang dari badan, Kavi periwinkle
export const MascotColors = {
  kuviBody: Palette['pink-300'],
  kuviHead: ExtraColors.mascotHead,
  kuviBelly: Palette['pink-50'],
  kuviInnerEar: Palette['pink-500'],
  kuviCheek: Palette['pink-500'],
  kuviWhisker: Palette['pink-400'],
  kuviRibbon: Palette['butter-300'],
  kuviEye: Palette['plum-900'],
  eyeSparkle: ExtraColors.white,
  kaviBody: Palette['periwinkle-300'],
  kaviHead: ExtraColors.kaviHead,
  kaviBellyHeart: Palette['pink-500'],
  thought: Palette['periwinkle-300'],
  sleepMark: Palette['periwinkle-300'],
  sweatDrop: Palette['periwinkle-300'],
} as const;

export type MascotColorName = keyof typeof MascotColors;
export type MascotColorValue = (typeof MascotColors)[MascotColorName];

// Opasitas pipi dan batas elemen per komponen maskot dan shape buddy, bagian 10.6
export const MascotLimits = {
  maxElementsPerPose: 30,
  maxShapeBuddyElements: 8,
  maxSvgPerScreen: 12,
  cheekOpacity: 0.55,
  mascotPerScreen: 1,
  blinkMinIntervalMs: 3000,
} as const;

export type MascotLimitName = keyof typeof MascotLimits;

export const MascotViewBox = {
  width: 200,
  height: 210,
} as const;

export type MascotViewBoxName = keyof typeof MascotViewBox;

export const MascotPose = {
  greeting: 'greeting',
  happy: 'happy',
  thinking: 'thinking',
  softShock: 'softShock',
  sleeping: 'sleeping',
} as const;

export type MascotPoseName = keyof typeof MascotPose;
export type MascotPoseValue = (typeof MascotPose)[MascotPoseName];

export type MascotPoseSpec = {
  readonly eyes: string;
  readonly brows: string;
  readonly mouth: string;
  readonly arms: string;
  readonly extras: readonly string[];
  readonly accessibilityLabel: string;
};

// Unsur tiap pose: mata, alis, mulut, tangan, dan tambahan. Label pembaca layar dari kanvas A2
export const MascotPoses = {
  greeting: {
    eyes: 'wide-sparkle',
    brows: 'raised',
    mouth: 'open-smile',
    arms: 'one-raised',
    extras: ['whiskers', 'ribbon', 'tail'],
    accessibilityLabel: 'Kuvi menyapa dengan satu tangan terangkat',
  },
  happy: {
    eyes: 'closed-arc',
    brows: 'none',
    mouth: 'open-wide',
    arms: 'both-raised',
    extras: ['whiskers', 'ribbon', 'tail'],
    accessibilityLabel: 'Kuvi senang dengan dua tangan terangkat',
  },
  thinking: {
    eyes: 'wide-sparkle',
    brows: 'slanted',
    mouth: 'small-flat',
    arms: 'hand-on-chin',
    extras: ['whiskers', 'ribbon', 'tail', 'thought-dots'],
    accessibilityLabel: 'Kuvi berpikir dengan tangan di dagu',
  },
  softShock: {
    eyes: 'round-small',
    brows: 'raised-worried',
    mouth: 'small-o',
    arms: 'both-down',
    extras: ['whiskers', 'ribbon', 'tail', 'sweat-drop'],
    accessibilityLabel: 'Kuvi kaget lembut dengan setetes keringat',
  },
  sleeping: {
    eyes: 'closed-down-arc',
    brows: 'none',
    mouth: 'dot',
    arms: 'both-down',
    extras: ['whiskers', 'ribbon', 'tail', 'sleep-marks'],
    accessibilityLabel: 'Kuvi tidur',
  },
} as const satisfies Record<MascotPoseValue, MascotPoseSpec>;

export type MascotPoseSpecValue = (typeof MascotPoses)[MascotPoseValue];

export const KaviSpec = {
  accessibilityLabel: 'Kavi, pasangan Kuvi berwarna periwinkle',
  bellyElement: 'small-heart',
  onlyWithKuvi: true,
  coupleModesOnly: true,
} as const;

export type KaviSpecName = keyof typeof KaviSpec;

export const MascotScreen = {
  login: 'login',
  home: 'home',
  countdown: 'countdown',
  correct: 'correct',
  match: 'match',
  finalResultWin: 'finalResultWin',
  loading: 'loading',
  waitingPlayer: 'waitingPlayer',
  wrong: 'wrong',
  serverError: 'serverError',
  offline: 'offline',
  galleryEmpty: 'galleryEmpty',
  historyEmpty: 'historyEmpty',
  partnerAway: 'partnerAway',
  loginFailed: 'loginFailed',
} as const;

export type MascotScreenName = keyof typeof MascotScreen;
export type MascotScreenValue = (typeof MascotScreen)[MascotScreenName];

// Pemetaan layar atau keadaan ke pose, bagian 10.6 dan 10.8
export const MascotPoseByScreen = {
  login: MascotPose.greeting,
  home: MascotPose.greeting,
  countdown: MascotPose.happy,
  correct: MascotPose.happy,
  match: MascotPose.happy,
  finalResultWin: MascotPose.happy,
  loading: MascotPose.thinking,
  waitingPlayer: MascotPose.thinking,
  wrong: MascotPose.softShock,
  serverError: MascotPose.softShock,
  loginFailed: MascotPose.softShock,
  offline: MascotPose.sleeping,
  galleryEmpty: MascotPose.sleeping,
  historyEmpty: MascotPose.sleeping,
  partnerAway: MascotPose.thinking,
} as const satisfies Record<MascotScreenValue, MascotPoseValue>;

export type MascotPoseByScreenValue = (typeof MascotPoseByScreen)[MascotScreenValue];

// Layar yang tidak boleh memuat maskot: soal dan galat di dalam ronde
export const MascotForbiddenScreens = ['question', 'roundError'] as const;

export type MascotForbiddenScreenValue = (typeof MascotForbiddenScreens)[number];

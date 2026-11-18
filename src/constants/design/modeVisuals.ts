import { Palette } from '@constants/theme';

import { ExtraColors } from './extraColors';

export const ModeId = {
  SPEED_BATTLE: 'SPEED_BATTLE',
  SURVIVAL: 'SURVIVAL',
  TAG_TEAM: 'TAG_TEAM',
  KNOW_YOUR_PARTNER: 'KNOW_YOUR_PARTNER',
  HEART_TO_HEART: 'HEART_TO_HEART',
  THIS_OR_THAT: 'THIS_OR_THAT',
  DOODLE_DATE: 'DOODLE_DATE',
  ARCADE_RUSH: 'ARCADE_RUSH',
} as const;

export type ModeIdName = keyof typeof ModeId;
export type ModeIdValue = (typeof ModeId)[ModeIdName];

export const ShapeKind = {
  circle: 'circle',
  roundedSquare: 'roundedSquare',
  capsule: 'capsule',
  fourPetal: 'fourPetal',
  heart: 'heart',
  diamond: 'diamond',
  tiltedSquare: 'tiltedSquare',
  roundedTriangle: 'roundedTriangle',
  botSquare: 'botSquare',
} as const;

export type ShapeKindName = keyof typeof ShapeKind;
export type ShapeKindValue = (typeof ShapeKind)[ShapeKindName];

export const ModeGroup = {
  quiz: 'quiz',
  couple: 'couple',
  creative: 'creative',
  arcade: 'arcade',
} as const;

export type ModeGroupName = keyof typeof ModeGroup;
export type ModeGroupValue = (typeof ModeGroup)[ModeGroupName];

export type ModeVisualSpec = {
  readonly shape: ShapeKindValue;
  readonly color: string;
  readonly group: ModeGroupValue;
  readonly shortLabel: string;
  readonly iconName: string;
  readonly rotationDegrees: number;
};

// Sudut putar persegi miring Doodle Date pada kanvas desain
const TiltedSquareRotation = -10;

// Shape buddy dan atribut visual tetap per mode, pemetaan bagian 10.6
export const ModeVisuals = {
  SPEED_BATTLE: {
    shape: ShapeKind.circle,
    color: Palette['butter-300'],
    group: ModeGroup.quiz,
    shortLabel: 'Speed Battle',
    iconName: 'bolt',
    rotationDegrees: 0,
  },
  SURVIVAL: {
    shape: ShapeKind.roundedSquare,
    color: Palette['mint-300'],
    group: ModeGroup.quiz,
    shortLabel: 'Survival',
    iconName: 'heart-pulse',
    rotationDegrees: 0,
  },
  TAG_TEAM: {
    shape: ShapeKind.capsule,
    color: Palette['periwinkle-300'],
    group: ModeGroup.quiz,
    shortLabel: 'Tag Team',
    iconName: 'users',
    rotationDegrees: 0,
  },
  KNOW_YOUR_PARTNER: {
    shape: ShapeKind.fourPetal,
    color: Palette['lavender-200'],
    group: ModeGroup.couple,
    shortLabel: 'Know Your Partner',
    iconName: 'flower',
    rotationDegrees: 0,
  },
  HEART_TO_HEART: {
    shape: ShapeKind.heart,
    color: Palette['pink-400'],
    group: ModeGroup.couple,
    shortLabel: 'Heart to Heart',
    iconName: 'heart',
    rotationDegrees: 0,
  },
  THIS_OR_THAT: {
    shape: ShapeKind.diamond,
    color: Palette['pink-300'],
    group: ModeGroup.couple,
    shortLabel: 'This or That',
    iconName: 'shuffle',
    rotationDegrees: 0,
  },
  DOODLE_DATE: {
    shape: ShapeKind.tiltedSquare,
    color: Palette['butter-300'],
    group: ModeGroup.creative,
    shortLabel: 'Doodle Date',
    iconName: 'pencil',
    rotationDegrees: TiltedSquareRotation,
  },
  ARCADE_RUSH: {
    shape: ShapeKind.roundedTriangle,
    color: Palette['periwinkle-300'],
    group: ModeGroup.arcade,
    shortLabel: 'Arcade Rush',
    iconName: 'gamepad',
    rotationDegrees: 0,
  },
} as const satisfies Record<ModeIdValue, ModeVisualSpec>;

export type ModeVisualValue = (typeof ModeVisuals)[ModeIdValue];

// Avatar bot: kotak membulat periwinkle berantena, antena berujung butter
export const BotVisual = {
  shape: ShapeKind.botSquare,
  color: Palette['periwinkle-300'],
  antennaTipColor: Palette['butter-300'],
} as const;

export type BotVisualName = keyof typeof BotVisual;

// Warna mata dan pupil bersama untuk semua shape buddy
export const ShapeBuddyEyes = {
  white: ExtraColors.white,
  pupil: Palette['plum-900'],
  count: 2,
} as const;

export type ShapeBuddyEyesName = keyof typeof ShapeBuddyEyes;

export type CategoryVisualSpec = {
  readonly label: string;
  readonly color: string;
  readonly shape: ShapeKindValue;
};

// Cip kategori: warna palet tetap per kategori agar dikenali tanpa membaca
export const CategoryVisuals = {
  GENERAL_KNOWLEDGE: {
    label: 'General Knowledge',
    color: Palette['butter-300'],
    shape: ShapeKind.circle,
  },
  GUESS_THE_COUNTRY: {
    label: 'Guess the Country',
    color: Palette['mint-300'],
    shape: ShapeKind.roundedSquare,
  },
  RELATIONSHIP: { label: 'Relationship', color: Palette['pink-200'], shape: ShapeKind.heart },
  PARTNERS_FAMILY: {
    label: "Partner's Family",
    color: Palette['lavender-200'],
    shape: ShapeKind.fourPetal,
  },
  DAILY_VIBES: { label: 'Daily Vibes', color: Palette['pink-200'], shape: ShapeKind.diamond },
  DATE_AND_TRAVEL: { label: 'Date & Travel', color: Palette['pink-200'], shape: ShapeKind.diamond },
  ANIMALS: { label: 'Animals', color: Palette['butter-300'], shape: ShapeKind.tiltedSquare },
  PLANTS: { label: 'Plants', color: Palette['mint-300'], shape: ShapeKind.roundedSquare },
  OBJECTS: { label: 'Objects', color: Palette['periwinkle-300'], shape: ShapeKind.capsule },
  MIXED: { label: 'Mixed', color: Palette['lavender-200'], shape: ShapeKind.fourPetal },
} as const satisfies Record<string, CategoryVisualSpec>;

export type CategoryIdName = keyof typeof CategoryVisuals;
export type CategoryVisualValue = (typeof CategoryVisuals)[CategoryIdName];

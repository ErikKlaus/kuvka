import { Palette } from '@constants/theme';

import {
  AnswerCardSize,
  ButtonSize,
  ChipSize,
  PlayerSlotSize,
  StepMarkerSize,
  TimeBarSize,
} from './componentSizes';
import { ExtraColors } from './extraColors';
import { SolidShadows } from './shadows';

export type BorderStyleName = 'solid' | 'dashed';

export type SurfaceStyleSpec = {
  readonly backgroundColor: string;
  readonly borderColor: string;
  readonly borderWidth: number;
  readonly borderStyle: BorderStyleName;
  readonly textColor: string;
  readonly opacity: number;
};

// Opasitas keadaan: kartu lain meredup saat ada yang terpilih, nonaktif 50 persen, bagian 10.5
export const StateOpacity = {
  full: 1,
  disabled: 0.5,
  dimmedSibling: 0.5,
} as const;

export type StateOpacityName = keyof typeof StateOpacity;

// Skala dan durasi tekan kartu jawaban 0,97 selama 150 ms
export const PressFeedback = {
  answerCardScale: 0.97,
  durationMs: 150,
} as const;

export type PressFeedbackName = keyof typeof PressFeedback;

export type ButtonVariantName =
  'primary' | 'secondary' | 'periwinkle' | 'heroCompanion' | 'text' | 'icon';
export type ButtonStateName = 'default' | 'pressed' | 'focused' | 'loading' | 'disabled';

export type ButtonStyleSpec = {
  readonly backgroundColor: string;
  readonly borderColor: string;
  readonly borderWidth: number;
  readonly textColor: string;
  readonly shadowColor: string;
  readonly shadowOffset: number;
  readonly opacity: number;
  readonly translateY: number;
  readonly underline: boolean;
  readonly height: number;
};

const buttonBase = {
  primary: {
    backgroundColor: Palette['pink-400'],
    borderColor: Palette['pink-400'],
    borderWidth: 0,
    textColor: Palette['plum-900'],
    shadowColor: SolidShadows.primary.color,
    shadowOffset: SolidShadows.primary.offset,
    underline: false,
    height: ButtonSize.height,
  },
  secondary: {
    backgroundColor: Palette.cream,
    borderColor: Palette['pink-300'],
    borderWidth: ButtonSize.secondaryBorderWidth,
    textColor: Palette['plum-900'],
    shadowColor: SolidShadows.secondary.color,
    shadowOffset: SolidShadows.secondary.offset,
    underline: false,
    height: ButtonSize.height,
  },
  periwinkle: {
    backgroundColor: Palette['periwinkle-300'],
    borderColor: Palette['periwinkle-300'],
    borderWidth: 0,
    textColor: Palette['plum-900'],
    shadowColor: SolidShadows.periwinkle.color,
    shadowOffset: SolidShadows.periwinkle.offset,
    underline: false,
    height: ButtonSize.height,
  },
  heroCompanion: {
    backgroundColor: ExtraColors.white,
    borderColor: Palette['pink-300'],
    borderWidth: ButtonSize.secondaryBorderWidth,
    textColor: Palette['plum-900'],
    shadowColor: SolidShadows.heroLight.color,
    shadowOffset: SolidShadows.heroLight.offset,
    underline: false,
    height: ButtonSize.height,
  },
  text: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
    textColor: Palette['plum-900'],
    shadowColor: 'transparent',
    shadowOffset: 0,
    underline: true,
    height: ButtonSize.textHeight,
  },
  icon: {
    backgroundColor: Palette['pink-100'],
    borderColor: Palette['pink-100'],
    borderWidth: 0,
    textColor: Palette['plum-900'],
    shadowColor: 'transparent',
    shadowOffset: 0,
    underline: false,
    height: ButtonSize.iconDiameter,
  },
} as const;

// Warna tombol nonaktif: latar pink-100, teks plum-600, tanpa bayangan, bagian kit merek
const disabledOverride = {
  backgroundColor: Palette['pink-100'],
  borderColor: Palette['pink-100'],
  textColor: Palette['plum-600'],
  shadowColor: 'transparent',
  shadowOffset: 0,
} as const;

// Bangun gaya tombol per varian dan keadaan. Ditekan turun sejauh bayangan, fokus menebalkan garis tepi
export function buttonStyle(variant: ButtonVariantName, state: ButtonStateName): ButtonStyleSpec {
  const base = buttonBase[variant];
  if (state === 'disabled') {
    return {
      ...base,
      ...disabledOverride,
      borderWidth: 0,
      opacity: StateOpacity.full,
      translateY: 0,
    };
  }
  if (state === 'pressed') {
    return { ...base, shadowOffset: 0, opacity: StateOpacity.full, translateY: base.shadowOffset };
  }
  if (state === 'focused') {
    return {
      ...base,
      borderColor: Palette['pink-500'],
      borderWidth: ButtonSize.secondaryBorderWidth,
      opacity: StateOpacity.full,
      translateY: 0,
    };
  }
  if (state === 'loading') {
    return { ...base, opacity: StateOpacity.full, translateY: 0 };
  }
  return { ...base, opacity: StateOpacity.full, translateY: 0 };
}

export type AnswerCardStateName =
  'default' | 'pressed' | 'selected' | 'correct' | 'wrong' | 'disabled';

// Enam keadaan kartu jawaban persis tabel 10.5
export const AnswerCardStyles = {
  default: {
    backgroundColor: Palette.cream,
    borderColor: Palette['pink-200'],
    borderWidth: AnswerCardSize.defaultBorderWidth,
    borderStyle: 'solid',
    textColor: Palette['plum-900'],
    opacity: StateOpacity.full,
  },
  pressed: {
    backgroundColor: Palette.cream,
    borderColor: Palette['pink-200'],
    borderWidth: AnswerCardSize.defaultBorderWidth,
    borderStyle: 'solid',
    textColor: Palette['plum-900'],
    opacity: StateOpacity.full,
  },
  selected: {
    backgroundColor: Palette['pink-200'],
    borderColor: Palette['pink-500'],
    borderWidth: AnswerCardSize.selectedBorderWidth,
    borderStyle: 'solid',
    textColor: Palette['plum-900'],
    opacity: StateOpacity.full,
  },
  correct: {
    backgroundColor: ExtraColors.correctBackground,
    borderColor: Palette.success,
    borderWidth: AnswerCardSize.correctBorderWidth,
    borderStyle: 'solid',
    textColor: Palette['plum-900'],
    opacity: StateOpacity.full,
  },
  wrong: {
    backgroundColor: Palette['pink-50'],
    borderColor: ExtraColors.dashedBorder,
    borderWidth: AnswerCardSize.wrongBorderWidth,
    borderStyle: 'dashed',
    textColor: Palette['plum-600'],
    opacity: StateOpacity.full,
  },
  disabled: {
    backgroundColor: Palette.cream,
    borderColor: Palette['pink-200'],
    borderWidth: AnswerCardSize.defaultBorderWidth,
    borderStyle: 'solid',
    textColor: Palette['plum-600'],
    opacity: StateOpacity.disabled,
  },
} as const satisfies Record<AnswerCardStateName, SurfaceStyleSpec>;

export type AnswerCardStyleValue = (typeof AnswerCardStyles)[AnswerCardStateName];

// Warna lencana huruf opsi per keadaan kartu jawaban
export const AnswerBadgeColor = {
  default: Palette['pink-100'],
  pressed: Palette['pink-100'],
  selected: Palette['pink-400'],
  correct: Palette['mint-300'],
  wrong: Palette['pink-100'],
  disabled: Palette['pink-100'],
} as const satisfies Record<AnswerCardStateName, string>;

export type AnswerBadgeColorValue = (typeof AnswerBadgeColor)[AnswerCardStateName];

export type ChipKindName =
  'host' | 'ready' | 'bot' | 'teamA' | 'teamB' | 'category' | 'studyCase' | 'round';

// Warna cip per jenis. Host pink-100, Ready mint, BOT periwinkle, Team A butter, Team B lavender
export const ChipColors = {
  host: Palette['pink-100'],
  ready: Palette['mint-300'],
  bot: Palette['periwinkle-300'],
  teamA: Palette['butter-300'],
  teamB: Palette['lavender-200'],
  category: Palette['butter-300'],
  studyCase: Palette['lavender-200'],
  round: Palette['pink-100'],
} as const satisfies Record<ChipKindName, string>;

export type ChipColorValue = (typeof ChipColors)[ChipKindName];

// Ukuran cip per konteks: 24 pada lobi dan soal, 28 pada kit merek
export const ChipStyleSpec = {
  textColor: Palette['plum-900'],
  height: ChipSize.height,
  paddingHorizontal: ChipSize.paddingHorizontal,
} as const;

export type SlotStateName = 'filled' | 'empty' | 'bot';

// Slot pemain: terisi di atas cream, kosong bergaris putus pink-300 di atas pink-50, bot periwinkle
export const PlayerSlotStyles = {
  filled: {
    cardBackground: Palette.cream,
    cardBorderWidth: 0,
    cardBorderColor: Palette.cream,
    avatarBackground: Palette['pink-200'],
    borderStyle: 'solid',
  },
  empty: {
    cardBackground: Palette['pink-50'],
    cardBorderWidth: PlayerSlotSize.emptyBorderWidth,
    cardBorderColor: Palette['pink-300'],
    avatarBackground: Palette['pink-100'],
    borderStyle: 'dashed',
  },
  bot: {
    cardBackground: Palette.cream,
    cardBorderWidth: 0,
    cardBorderColor: Palette.cream,
    avatarBackground: Palette['periwinkle-300'],
    borderStyle: 'solid',
  },
} as const;

export type PlayerSlotStyleValue = (typeof PlayerSlotStyles)[SlotStateName];

// Bilah waktu: lintasan pink-100, isi motif garis miring pink-400 dan pink-300 statis
export const TimeBarStyle = {
  trackColor: Palette['pink-100'],
  stripeColorA: Palette['pink-400'],
  stripeColorB: Palette['pink-300'],
  pausedFillColor: Palette['pink-300'],
  stripeWidth: TimeBarSize.stripeWidth,
  stripeAngle: TimeBarSize.stripeAngle,
  height: TimeBarSize.height,
  lowTimeBorderColor: Palette.warning,
  lowTimeThresholdSeconds: 3,
} as const;

export type TimeBarStyleName = keyof typeof TimeBarStyle;

export type AnswerStatusName = 'correct' | 'wrong' | 'timeUp';

// Status jawaban: warna isi, garis tepi, ikon, dan teks. Warna, ikon, dan teks selalu bersama
export const AnswerStatusStyles = {
  correct: {
    fillColor: Palette['mint-300'],
    borderColor: Palette.success,
    iconName: 'check',
    iconColor: Palette['plum-900'],
    label: 'Yes, bener!',
  },
  wrong: {
    fillColor: Palette['pink-50'],
    borderColor: ExtraColors.dashedBorder,
    iconName: 'cross',
    iconColor: Palette['plum-600'],
    label: 'Oops, belum tepat',
  },
  timeUp: {
    fillColor: Palette['butter-300'],
    borderColor: Palette.warning,
    iconName: 'clock',
    iconColor: Palette['plum-900'],
    label: "Time's Up!",
  },
} as const satisfies Record<AnswerStatusName, object>;

export type AnswerStatusStyleValue = (typeof AnswerStatusStyles)[AnswerStatusName];

// Penanda langkah: aktif pink-500, lainnya pink-300
export const StepMarkerStyle = {
  activeColor: Palette['pink-500'],
  inactiveColor: Palette['pink-300'],
  width: StepMarkerSize.width,
  height: StepMarkerSize.height,
} as const;

export type StepMarkerStyleName = keyof typeof StepMarkerStyle;

// Nyawa: hati terisi pink-500, hati kosong pink-200
export const LifeStyle = {
  filled: Palette['pink-500'],
  empty: Palette['pink-200'],
  containerBackground: Palette.cream,
  containerBorder: Palette['pink-200'],
} as const;

export type LifeStyleName = keyof typeof LifeStyle;

// Segmented control: lintasan pink-100, penanda terpilih pink-400, label tidak terpilih plum-600
export const SegmentedStyle = {
  trackColor: Palette['pink-100'],
  thumbColor: Palette['pink-400'],
  selectedText: Palette['plum-900'],
  unselectedText: Palette['plum-600'],
} as const;

export type SegmentedStyleName = keyof typeof SegmentedStyle;

// Sakelar: lintasan mati pink-200, hidup pink-400, kenop putih
export const SwitchStyle = {
  offTrack: Palette['pink-200'],
  onTrack: Palette['pink-400'],
  knob: ExtraColors.white,
} as const;

export type SwitchStyleName = keyof typeof SwitchStyle;

// Tombol warna: terpilih bercincin pink-500. Tombol kuas terpilih berlatar pink-200
export const DrawingToolStyle = {
  colorSelectedRing: Palette['pink-500'],
  brushBackground: Palette['pink-100'],
  brushSelectedBackground: Palette['pink-200'],
  brushSelectedBorder: Palette['pink-500'],
  brushDot: Palette['plum-900'],
  reactionBackground: Palette['pink-100'],
  reactionSelectedBackground: Palette['pink-200'],
  canvasFrameBackground: Palette.cream,
  canvasFrameBorder: Palette['pink-200'],
} as const;

export type DrawingToolStyleName = keyof typeof DrawingToolStyle;

// Warna goresan Doodle Date. Hanya untuk goresan, tidak untuk antarmuka
export const StrokeColors = {
  plum: Palette['plum-900'],
  pink: Palette['pink-500'],
  orange: ExtraColors.strokeOrange,
  green: ExtraColors.strokeGreen,
  blue: ExtraColors.strokeBlue,
  brown: ExtraColors.strokeBrown,
} as const;

export type StrokeColorName = keyof typeof StrokeColors;
export type StrokeColorValue = (typeof StrokeColors)[StrokeColorName];

// HUD arcade: latar cream opasitas 85 persen, teks plum-900
export const ArcadeHudStyle = {
  background: Palette.cream,
  text: Palette['plum-900'],
  arenaBackground: Palette['pink-100'],
  arenaBorder: Palette['pink-200'],
} as const;

export type ArcadeHudStyleName = keyof typeof ArcadeHudStyle;

// Banner status: waktu habis butter, koneksi dan baca dulu periwinkle, informasi lavender
export const BannerColors = {
  timeUp: Palette['butter-300'],
  readFirst: Palette['periwinkle-300'],
  reconnecting: Palette['periwinkle-300'],
  info: Palette['lavender-200'],
} as const;

export type BannerColorName = keyof typeof BannerColors;

// Kolom masukan: bawaan pink-200, galat danger, latar pink-50
export const TextInputStyle = {
  background: Palette['pink-50'],
  border: Palette['pink-200'],
  errorBorder: Palette.danger,
  text: Palette['plum-900'],
  placeholder: Palette['plum-600'],
} as const;

export type TextInputStyleName = keyof typeof TextInputStyle;

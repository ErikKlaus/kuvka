// Nama keluarga fon. Berkas ttf dimuat lewat expo-font dengan kunci yang sama
export const FontFamily = {
  display: 'LilitaOne',
  textMedium: 'PlusJakartaSans-Medium',
  textBold: 'PlusJakartaSans-Bold',
} as const;

export type FontFamilyName = keyof typeof FontFamily;
export type FontFamilyValue = (typeof FontFamily)[FontFamilyName];

// Fon cadangan bila berkas fon belum siap. Lilita One memakai sistem tebal
export const FontFallback = {
  display: 'system-ui',
  text: 'system-ui',
} as const;

export type FontFallbackName = keyof typeof FontFallback;
export type FontFallbackValue = (typeof FontFallback)[FontFallbackName];

// Bobot fon. Lilita One hanya bobot 400, Plus Jakarta Sans 500 dan 700
export const FontWeight = {
  display: '400',
  medium: '500',
  bold: '700',
} as const;

export type FontWeightName = keyof typeof FontWeight;
export type FontWeightValue = (typeof FontWeight)[FontWeightName];

// Batas skala fon sistem yang dihormati, bagian 9.8
export const MaxFontSizeMultiplier = 1.3;

// Ukuran fon dalam dp, diambil dari tabel 10.5, 10.9, dan kanvas desain
export const FontSize = {
  caption: 12,
  chip: 12,
  segmented: 13,
  bodySmall: 14,
  body: 15,
  option: 16,
  questionLong: 17,
  subtitle: 18,
  buttonLabel: 20,
  screenTitle: 22,
  thisOrThatLongTitle: 22,
  sectionTitle: 24,
  questionQuick: 28,
  timerNumber: 28,
  thisOrThatHeader: 30,
  thisOrThatCardTitle: 34,
  doodleTheme: 36,
  countdownLabel: 44,
  roomCode: 48,
  scoreHuge: 56,
  winnerTitle: 68,
  heroTitle: 88,
  countdownNumber: 150,
} as const;

export type FontSizeName = keyof typeof FontSize;
export type FontSizeValue = (typeof FontSize)[FontSizeName];

// Tinggi baris sebagai pengali ukuran fon
export const LineHeightRatio = {
  tight: 1,
  display: 1.1,
  title: 1.2,
  questionLong: 1.3,
  option: 1.35,
  story: 1.45,
  body: 1.4,
} as const;

export type LineHeightRatioName = keyof typeof LineHeightRatio;
export type LineHeightRatioValue = (typeof LineHeightRatio)[LineHeightRatioName];

// Jarak antarhuruf untuk kode room
export const LetterSpacing = {
  roomCode: 6,
  none: 0,
} as const;

export type LetterSpacingName = keyof typeof LetterSpacing;
export type LetterSpacingValue = (typeof LetterSpacing)[LetterSpacingName];

export type TextStyleSpec = {
  readonly fontFamily: FontFamilyValue;
  readonly fontWeight: FontWeightValue;
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing?: number;
};

// Hitung tinggi baris dp dari ukuran dan pengali, dibulatkan ke bilangan bulat
export function toLineHeight(fontSize: number, ratio: number): number {
  return Math.round(fontSize * ratio);
}

// Gaya teks per peran. Pertanyaan dan cerita Study Case mengikuti bagian 10.9
export const TextStyles = {
  heroTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.heroTitle,
    lineHeight: toLineHeight(FontSize.heroTitle, LineHeightRatio.tight),
  },
  winnerTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.winnerTitle,
    lineHeight: toLineHeight(FontSize.winnerTitle, LineHeightRatio.tight),
  },
  countdownNumber: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.countdownNumber,
    lineHeight: toLineHeight(FontSize.countdownNumber, LineHeightRatio.tight),
  },
  countdownLabel: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.countdownLabel,
    lineHeight: toLineHeight(FontSize.countdownLabel, LineHeightRatio.tight),
  },
  scoreHuge: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.scoreHuge,
    lineHeight: toLineHeight(FontSize.scoreHuge, LineHeightRatio.tight),
  },
  roomCode: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.roomCode,
    lineHeight: toLineHeight(FontSize.roomCode, LineHeightRatio.tight),
    letterSpacing: LetterSpacing.roomCode,
  },
  screenTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.screenTitle,
    lineHeight: toLineHeight(FontSize.screenTitle, LineHeightRatio.display),
  },
  sectionTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.sectionTitle,
    lineHeight: toLineHeight(FontSize.sectionTitle, LineHeightRatio.display),
  },
  buttonLabel: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.buttonLabel,
    lineHeight: toLineHeight(FontSize.buttonLabel, LineHeightRatio.tight),
  },
  timerNumber: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.timerNumber,
    lineHeight: toLineHeight(FontSize.timerNumber, LineHeightRatio.tight),
  },
  questionQuick: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.questionQuick,
    lineHeight: toLineHeight(FontSize.questionQuick, LineHeightRatio.title),
  },
  thisOrThatCardTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.thisOrThatCardTitle,
    lineHeight: toLineHeight(FontSize.thisOrThatCardTitle, LineHeightRatio.tight),
  },
  thisOrThatLongTitle: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.thisOrThatLongTitle,
    lineHeight: toLineHeight(FontSize.thisOrThatLongTitle, LineHeightRatio.display),
  },
  doodleTheme: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.doodleTheme,
    lineHeight: toLineHeight(FontSize.doodleTheme, LineHeightRatio.tight),
  },
  studyCaseContext: {
    fontFamily: FontFamily.textMedium,
    fontWeight: FontWeight.medium,
    fontSize: FontSize.bodySmall,
    lineHeight: toLineHeight(FontSize.bodySmall, LineHeightRatio.story),
  },
  studyCaseQuestion: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.questionLong,
    lineHeight: toLineHeight(FontSize.questionLong, LineHeightRatio.questionLong),
  },
  option: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.bodySmall,
    lineHeight: toLineHeight(FontSize.bodySmall, LineHeightRatio.option),
  },
  optionQuick: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.option,
    lineHeight: toLineHeight(FontSize.option, LineHeightRatio.body),
  },
  optionBadge: {
    fontFamily: FontFamily.display,
    fontWeight: FontWeight.display,
    fontSize: FontSize.option,
    lineHeight: toLineHeight(FontSize.option, LineHeightRatio.tight),
  },
  body: {
    fontFamily: FontFamily.textMedium,
    fontWeight: FontWeight.medium,
    fontSize: FontSize.body,
    lineHeight: toLineHeight(FontSize.body, LineHeightRatio.body),
  },
  bodyBold: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.body,
    lineHeight: toLineHeight(FontSize.body, LineHeightRatio.body),
  },
  subtitle: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.subtitle,
    lineHeight: toLineHeight(FontSize.subtitle, LineHeightRatio.body),
  },
  segmentedLabel: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.segmented,
    lineHeight: toLineHeight(FontSize.segmented, LineHeightRatio.body),
  },
  chipLabel: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.chip,
    lineHeight: toLineHeight(FontSize.chip, LineHeightRatio.body),
  },
  caption: {
    fontFamily: FontFamily.textMedium,
    fontWeight: FontWeight.medium,
    fontSize: FontSize.caption,
    lineHeight: toLineHeight(FontSize.caption, LineHeightRatio.body),
  },
  captionBold: {
    fontFamily: FontFamily.textBold,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.caption,
    lineHeight: toLineHeight(FontSize.caption, LineHeightRatio.body),
  },
} as const satisfies Record<string, TextStyleSpec>;

export type TextStyleName = keyof typeof TextStyles;
export type TextStyleValue = (typeof TextStyles)[TextStyleName];

// Skala spasi dasar dari bagian 10.2, satuan dp
export const SpaceScale = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export type SpaceScaleName = keyof typeof SpaceScale;
export type SpaceScaleValue = (typeof SpaceScale)[SpaceScaleName];

// Padding horizontal layar. Nilai 20 dari kanvas, di luar skala dasar
export const ScreenPaddingHorizontal = 20;

// Spasi semantik per konteks, merujuk skala dasar atau kanvas
export const SemanticSpace = {
  screenPaddingHorizontal: ScreenPaddingHorizontal,
  screenPaddingTop: SpaceScale.xl,
  screenPaddingBottom: SpaceScale.xl,
  cardPadding: SpaceScale.lg,
  cardPaddingLarge: 20,
  cardPaddingCompact: SpaceScale.md,
  optionGap: SpaceScale.md,
  sectionGap: SpaceScale.lg,
  stackGap: SpaceScale.md,
  chipGap: SpaceScale.sm,
  chipPaddingHorizontal: 10,
  pillPaddingHorizontal: SpaceScale.lg,
  badgeToTextGap: 14,
  iconToTextGap: SpaceScale.md,
  headerToContentGap: SpaceScale.md,
  gridGap: SpaceScale.md,
  bottomActionGap: SpaceScale.md,
  bottomActionInset: SpaceScale.xl,
  studyCaseCardPadding: SpaceScale.md,
  optionPaddingVertical: SpaceScale.md,
  optionPaddingHorizontal: SpaceScale.lg,
  sheetPaddingHorizontal: 20,
  sheetHandleToTitleGap: SpaceScale.sm,
  listItemGap: SpaceScale.sm,
  inlineGap: SpaceScale.xs,
} as const;

export type SemanticSpaceName = keyof typeof SemanticSpace;
export type SemanticSpaceValue = (typeof SemanticSpace)[SemanticSpaceName];

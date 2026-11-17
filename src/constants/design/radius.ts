// Skala radius dasar. Kartu 24, pil 9999, opsi 20, This or That 28, kotak cerita 16
export const Radius = {
  card: 24,
  pill: 9999,
  option: 20,
  thisOrThat: 28,
  storyBox: 16,
  sheet: 32,
  heroCard: 28,
  compactCard: 18,
  bubble: 22,
  bubbleTail: 6,
  blobCircle: 9999,
  confettiSquare: 4,
} as const;

export type RadiusName = keyof typeof Radius;
export type RadiusValue = (typeof Radius)[RadiusName];

// Radius per komponen, merujuk skala dasar
export const ComponentRadius = {
  primaryButton: Radius.pill,
  secondaryButton: Radius.pill,
  iconButton: Radius.pill,
  answerCard: Radius.option,
  thisOrThatCard: Radius.thisOrThat,
  modeCard: Radius.card,
  segmentedControl: Radius.pill,
  segmentedThumb: Radius.pill,
  switchTrack: Radius.pill,
  switchKnob: Radius.pill,
  playerSlot: Radius.pill,
  playerCard: Radius.card,
  chip: Radius.pill,
  heart: Radius.pill,
  stepMarker: Radius.pill,
  comparisonCard: Radius.option,
  canvasFrame: Radius.option,
  doodleCanvas: Radius.card,
  arcadeCanvas: Radius.thisOrThat,
  colorButton: Radius.pill,
  brushButton: Radius.pill,
  reactionButton: Radius.pill,
  arcadeHud: Radius.pill,
  arcadeHudPlayer: Radius.compactCard,
  questionCard: Radius.card,
  storyBox: Radius.storyBox,
  optionBadge: Radius.pill,
  timeBar: Radius.pill,
  textInput: Radius.pill,
  infoCard: Radius.card,
  heroPanel: Radius.heroCard,
  bottomSheet: Radius.sheet,
  sheetHandle: Radius.pill,
  speechBubble: Radius.bubble,
  banner: Radius.card,
  avatar: Radius.pill,
  galleryThumbnail: Radius.compactCard,
  countdownRing: Radius.pill,
} as const;

export type ComponentRadiusName = keyof typeof ComponentRadius;
export type ComponentRadiusValue = (typeof ComponentRadius)[ComponentRadiusName];

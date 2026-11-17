import { MinTouchTarget } from './layout';

// Tombol: tinggi 56 untuk pil utama dan sekunder, 48 untuk tombol teks dan ikon, bagian 10.5
export const ButtonSize = {
  height: 56,
  heroHeight: 58,
  textHeight: MinTouchTarget,
  iconDiameter: MinTouchTarget,
  secondaryBorderWidth: 2,
  compactHeight: 52,
  inlineHeight: MinTouchTarget,
} as const;

export type ButtonSizeName = keyof typeof ButtonSize;
export type ButtonSizeValue = (typeof ButtonSize)[ButtonSizeName];

// Kartu jawaban: tinggi minimal 64, lencana 36 pada Quick dan 32 pada Study Case
export const AnswerCardSize = {
  minHeight: 64,
  minHeightDense: 60,
  badgeDiameter: 36,
  badgeDiameterStudyCase: 32,
  checkIcon: 22,
  crossIcon: 20,
  defaultBorderWidth: 1.5,
  selectedBorderWidth: 3,
  correctBorderWidth: 3,
  wrongBorderWidth: 2,
  maxLinesStudyCase: 3,
} as const;

export type AnswerCardSizeName = keyof typeof AnswerCardSize;
export type AnswerCardSizeValue = (typeof AnswerCardSize)[AnswerCardSizeName];

// Kartu This or That: minimal 120 pada tabel, 150 pada soal panjang, 190 pada kanvas
export const ThisOrThatCardSize = {
  minHeight: 120,
  minHeightLong: 150,
  canvasHeight: 190,
  orChipDiameter: 44,
  orChipGap: 22,
  badgeDiameter: 44,
  longDescriptionMaxLines: 3,
} as const;

export type ThisOrThatCardSizeName = keyof typeof ThisOrThatCardSize;
export type ThisOrThatCardSizeValue = (typeof ThisOrThatCardSize)[ThisOrThatCardSizeName];

// Kartu mode di daftar gulir mendatar: 140 kali 160
export const ModeCardSize = {
  width: 140,
  height: 160,
  settingsTileHeight: 92,
  settingsTileIcon: 40,
  settingsTileBorderWidth: 2,
  settingsTileSelectedBorderWidth: 3,
  shapeBuddyHomeList: 44,
  shapeBuddyHomeGallery: 48,
} as const;

export type ModeCardSizeName = keyof typeof ModeCardSize;
export type ModeCardSizeValue = (typeof ModeCardSize)[ModeCardSizeName];

// Segmented control tinggi 44 dengan padding dalam 4
export const SegmentedSize = {
  height: 44,
  innerPadding: 4,
} as const;

export type SegmentedSizeName = keyof typeof SegmentedSize;
export type SegmentedSizeValue = (typeof SegmentedSize)[SegmentedSizeName];

// Sakelar pil 52 kali 32 dengan kenop 24, area sentuh 48
export const SwitchSize = {
  width: 52,
  height: 32,
  knobDiameter: 24,
  padding: 4,
  touchTarget: MinTouchTarget,
} as const;

export type SwitchSizeName = keyof typeof SwitchSize;
export type SwitchSizeValue = (typeof SwitchSize)[SwitchSizeName];

// Slot pemain lingkaran 64, slot kosong bergaris putus 2
export const PlayerSlotSize = {
  avatarDiameter: 64,
  emptyBorderWidth: 2,
  addIcon: 26,
  cardPaddingVertical: 12,
  cardPaddingHorizontal: 10,
  chipRowGap: 6,
  columns: 2,
} as const;

export type PlayerSlotSizeName = keyof typeof PlayerSlotSize;
export type PlayerSlotSizeValue = (typeof PlayerSlotSize)[PlayerSlotSizeName];

// Cip: tinggi 24 untuk cip biasa, 28 pada kit merek, 32 pada reaksi dan lencana
export const ChipSize = {
  height: 24,
  heightBrandKit: 28,
  heightLarge: 32,
  paddingHorizontal: 10,
  paddingHorizontalBrandKit: 12,
  roundBadgeHeight: 36,
} as const;

export type ChipSizeName = keyof typeof ChipSize;
export type ChipSizeValue = (typeof ChipSize)[ChipSizeName];

// Nyawa ikon hati 20 pada tabel, 22 pada kanvas, 24 pada ikon umum
export const LifeSize = {
  icon: 20,
  iconCanvas: 22,
  containerHeight: 36,
  containerBorderWidth: 2,
  gap: 4,
} as const;

export type LifeSizeName = keyof typeof LifeSize;
export type LifeSizeValue = (typeof LifeSize)[LifeSizeName];

// Penanda langkah dua pil 32 kali 6
export const StepMarkerSize = {
  width: 32,
  height: 6,
  gap: 8,
} as const;

export type StepMarkerSizeName = keyof typeof StepMarkerSize;
export type StepMarkerSizeValue = (typeof StepMarkerSize)[StepMarkerSizeName];

// Kartu perbandingan: tinggi minimal 72, ikon hati di tengah
export const ComparisonCardSize = {
  minHeight: 72,
  gap: 12,
} as const;

export type ComparisonCardSizeName = keyof typeof ComparisonCardSize;
export type ComparisonCardSizeValue = (typeof ComparisonCardSize)[ComparisonCardSizeName];

// Bingkai kanvas: lebar layar dikurangi 32, garis tepi 1,5 pada tabel dan 3 pada kanvas
export const CanvasFrameSize = {
  widthInset: 32,
  borderWidth: 1.5,
  doodleBorderWidth: 3,
  doodleSquare: 350,
  arcadeWidth: 350,
  arcadeHeight: 525,
  arcadeAspectWidth: 2,
  arcadeAspectHeight: 3,
} as const;

export type CanvasFrameSizeName = keyof typeof CanvasFrameSize;
export type CanvasFrameSizeValue = (typeof CanvasFrameSize)[CanvasFrameSizeName];

// Tombol warna 40 dalam area sentuh 48, cincin terpilih 3, titik terpilih 34
export const ColorButtonSize = {
  swatchDiameter: 40,
  selectedSwatchDiameter: 34,
  touchTarget: MinTouchTarget,
  selectedRingWidth: 3,
} as const;

export type ColorButtonSizeName = keyof typeof ColorButtonSize;
export type ColorButtonSizeValue = (typeof ColorButtonSize)[ColorButtonSizeName];

// Tombol kuas 48 dengan titik tipis 8 dan tebal 18
export const BrushButtonSize = {
  diameter: MinTouchTarget,
  thinDot: 8,
  thickDot: 18,
  selectedBorderWidth: 3,
} as const;

export type BrushButtonSizeName = keyof typeof BrushButtonSize;
export type BrushButtonSizeValue = (typeof BrushButtonSize)[BrushButtonSizeName];

// Tombol reaksi pil tinggi 44, tiga sejajar. Tombol simpan dan hapus galeri 44
export const ReactionButtonSize = {
  height: 44,
  count: 3,
  galleryActionDiameter: 44,
} as const;

export type ReactionButtonSizeName = keyof typeof ReactionButtonSize;
export type ReactionButtonSizeValue = (typeof ReactionButtonSize)[ReactionButtonSizeName];

// HUD arcade pil tembus pandang tinggi 32 dengan opasitas latar 85 persen
export const ArcadeHudSize = {
  height: 32,
  backgroundOpacity: 0.85,
  playerBadgeDiameter: 28,
  playerBoardBorderWidth: 3,
  playerBoardColumns: 3,
  playerBoardGap: 8,
} as const;

export type ArcadeHudSizeName = keyof typeof ArcadeHudSize;
export type ArcadeHudSizeValue = (typeof ArcadeHudSize)[ArcadeHudSizeName];

// Avatar pemain: 64 di lobi, 52 di kepala beranda, 48 di giliran, 44 di daftar, 40 di tim
export const AvatarSize = {
  lobby: 64,
  homeHeader: 52,
  turnBanner: 48,
  list: 44,
  teamStack: 40,
  teamStackBorderWidth: 3,
  arcadeBoard: 28,
} as const;

export type AvatarSizeName = keyof typeof AvatarSize;
export type AvatarSizeValue = (typeof AvatarSize)[AvatarSizeName];

// Ukuran maskot Kuvi pada layar hero dan layar galat, viewBox 200 kali 210
export const MascotSize = {
  viewBoxWidth: 200,
  viewBoxHeight: 210,
  loginWidth: 270,
  loginHeight: 284,
  resultWidth: 190,
  resultHeight: 200,
  cardWidth: 170,
  cardHeight: 178,
  backdropCircle: 260,
  resultBackdropCircle: 170,
} as const;

export type MascotSizeName = keyof typeof MascotSize;
export type MascotSizeValue = (typeof MascotSize)[MascotSizeName];

// Shape buddy viewBox 56 kali 56. Ukuran tampil 40 di pengaturan, 52 di kit merek, 64 untuk bot
export const ShapeBuddySize = {
  viewBox: 56,
  settings: 40,
  brandKit: 52,
  homeCard: 48,
  listItem: 44,
  botSlot: 64,
  maxElements: 8,
} as const;

export type ShapeBuddySizeName = keyof typeof ShapeBuddySize;
export type ShapeBuddySizeValue = (typeof ShapeBuddySize)[ShapeBuddySizeName];

// Lencana huruf opsi 32 pada Study Case dan 36 pada Quick
export const OptionBadgeSize = {
  studyCase: 32,
  quick: 36,
} as const;

export type OptionBadgeSizeName = keyof typeof OptionBadgeSize;
export type OptionBadgeSizeValue = (typeof OptionBadgeSize)[OptionBadgeSizeName];

// Bilah waktu: tinggi 18, motif garis miring selebar 10 dengan sudut 135 derajat
export const TimeBarSize = {
  height: 18,
  stripeWidth: 10,
  stripeAngle: 135,
  numberMinWidth: 28,
  gap: 12,
} as const;

export type TimeBarSizeName = keyof typeof TimeBarSize;
export type TimeBarSizeValue = (typeof TimeBarSize)[TimeBarSizeName];

// Kolom masukan teks kode room dan nama tampilan
export const TextInputSize = {
  height: 52,
  borderWidth: 2,
  paddingHorizontal: 18,
  nameMaxLength: 20,
} as const;

export type TextInputSizeName = keyof typeof TextInputSize;
export type TextInputSizeValue = (typeof TextInputSize)[TextInputSizeName];

// Lingkaran hitung mundur: 220 dengan cincin 10, angka 150
export const CountdownRingSize = {
  diameter: 220,
  borderWidth: 10,
} as const;

export type CountdownRingSizeName = keyof typeof CountdownRingSize;
export type CountdownRingSizeValue = (typeof CountdownRingSize)[CountdownRingSizeName];

// Bottom sheet: pegangan 48 kali 5 dan radius atas 32
export const SheetSize = {
  handleWidth: 48,
  handleHeight: 5,
} as const;

export type SheetSizeName = keyof typeof SheetSize;
export type SheetSizeValue = (typeof SheetSize)[SheetSizeName];

// Ikon antarmuka umum dalam dp
export const IconSize = {
  small: 20,
  medium: 22,
  large: 26,
  gameHeart: 48,
  buddyHeart: 24,
} as const;

export type IconSizeName = keyof typeof IconSize;
export type IconSizeValue = (typeof IconSize)[IconSizeName];

// Cip ronde, nama mode, dan skor pada kepala layar soal: tinggi 36
export const QuestionHeaderSize = {
  pillHeight: 36,
  pillPaddingHorizontal: 16,
} as const;

export type QuestionHeaderSizeName = keyof typeof QuestionHeaderSize;
export type QuestionHeaderSizeValue = (typeof QuestionHeaderSize)[QuestionHeaderSizeName];

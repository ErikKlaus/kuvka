import { Colors, Palette } from '@constants/theme';
import { ExtraColors } from '@constants/design/extraColors';
import { Radius, ComponentRadius } from '@constants/design/radius';
import { SpaceScale, SemanticSpace } from '@constants/design/spacing';
import {
  FontFamily,
  FontFallback,
  FontSize,
  FontWeight,
  TextStyles,
} from '@constants/design/typography';
import { SolidShadows, SolidShadowOffset, SolidShadowColor } from '@constants/design/shadows';

// Sumber tunggal semua token desain Kuvka dari AGENTS.md bagian 10.2.
export const TOKENS = {
  palette: Palette,
  colors: Colors.light,
  extraColors: ExtraColors,
  spacing: SpaceScale,
  semanticSpace: SemanticSpace,
  radius: Radius,
  componentRadius: ComponentRadius,
  fontFamily: FontFamily,
  fontFallback: FontFallback,
  fontSize: FontSize,
  fontWeight: FontWeight,
  textStyles: TextStyles,
  shadows: SolidShadows,
  shadowOffset: SolidShadowOffset,
  shadowColor: SolidShadowColor,
} as const;

export type Tokens = typeof TOKENS;
export type PaletteToken = keyof typeof Palette;
export type ColorRole = keyof typeof Colors.light;

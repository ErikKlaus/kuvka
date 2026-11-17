import '@/global.css';

import { Platform } from 'react-native';

// Token palet dari CLAUDE.md bagian 10.2. Nilai heksadesimal hanya ditulis di sini
export const Palette = {
  'pink-50': '#FFF7FA',
  'pink-100': '#FFEAF2',
  'pink-200': '#FFD6E5',
  'pink-300': '#FFB8D2',
  'pink-400': '#FF9EC0',
  'pink-500': '#FF7FAE',
  'plum-900': '#4A1D35',
  'plum-600': '#7A4A63',
  cream: '#FFFDF9',
  'periwinkle-300': '#B9C2FF',
  'butter-300': '#FFE08A',
  'mint-300': '#A8E6CF',
  'lavender-200': '#E9DDFB',
  success: '#5CC9A7',
  warning: '#B45309',
  danger: '#B91C1C',
} as const;

// Palet hanya terang, tanpa mode gelap. Kunci lama dipertahankan agar komponen yang ada tetap jalan
export const Colors = {
  light: {
    text: Palette['plum-900'],
    textSecondary: Palette['plum-600'],
    background: Palette['pink-50'],
    backgroundElement: Palette['pink-100'],
    backgroundSelected: Palette['pink-200'],
    surface: Palette.cream,
    primary: Palette['pink-400'],
    primaryShadow: Palette['pink-500'],
    border: Palette['pink-200'],
    accent: Palette['periwinkle-300'],
    success: Palette.success,
    warning: Palette.warning,
    danger: Palette.danger,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

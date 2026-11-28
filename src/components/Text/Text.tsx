import { Text as RNText } from 'react-native';
import type { TextProps as RNTextProps } from 'react-native';

import { MaxFontSizeMultiplier } from '@constants/design/typography';

export type TextVariant =
  | 'display'
  | 'countdown'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'bodyBold'
  | 'caption'
  | 'question'
  | 'studyCaseContext'
  | 'studyCaseQuestion'
  | 'option'
  | 'button'
  | 'chip';

export type TextTone = 'primary' | 'secondary';

export interface TextProps extends RNTextProps {
  readonly variant?: TextVariant;
  readonly tone?: TextTone;
  readonly className?: string;
}

const VARIANT_CLASSES: Record<TextVariant, string> = {
  display: 'font-display text-[28px] leading-[31px]',
  countdown: 'font-display text-7xl leading-none',
  title: 'font-display text-[22px] leading-[26px]',
  subtitle: 'font-sans-bold text-[18px] leading-[25px]',
  body: 'font-sans-medium text-[15px] leading-[21px]',
  bodyBold: 'font-sans-bold text-[15px] leading-[21px]',
  caption: 'font-sans-medium text-[12px] leading-[17px]',
  question: 'font-display text-[28px] leading-[34px]',
  studyCaseContext: 'font-sans-medium text-[14px] leading-[20px]',
  studyCaseQuestion: 'font-sans-bold text-[17px] leading-[22px]',
  option: 'font-sans-bold text-[14px] leading-[19px]',
  button: 'font-display text-[20px] leading-[22px]',
  chip: 'font-sans-bold text-[12px] leading-[16px]',
};

const TONE_CLASSES: Record<TextTone, string> = {
  primary: 'text-plum-900',
  secondary: 'text-plum-600',
};

// Komponen teks Kuvka bertoken tipografi dengan batas skala fon sistem 1,3 kali.
export function Text({
  variant = 'body',
  tone = 'primary',
  className = '',
  maxFontSizeMultiplier = MaxFontSizeMultiplier,
  ...rest
}: TextProps) {
  const classes = `${VARIANT_CLASSES[variant]} ${TONE_CLASSES[tone]} ${className}`.trim();
  return <RNText maxFontSizeMultiplier={maxFontSizeMultiplier} className={classes} {...rest} />;
}

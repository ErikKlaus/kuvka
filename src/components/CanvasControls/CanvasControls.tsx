import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export const STROKE_COLOR_IDS = ['plum', 'pink', 'orange', 'green', 'blue', 'brown'] as const;

export type StrokeColorId = (typeof STROKE_COLOR_IDS)[number];

const STROKE_BG_CLASSES: Record<StrokeColorId, string> = {
  plum: 'bg-plum-900',
  pink: 'bg-pink-500',
  orange: 'bg-stroke-orange',
  green: 'bg-stroke-green',
  blue: 'bg-stroke-blue',
  brown: 'bg-stroke-brown',
};

export interface CanvasFrameProps {
  readonly children: ReactNode;
  readonly testID?: string;
}

// Bingkai kanvas persegi membulat berlatar cream dengan garis tepi pink-200.
export function CanvasFrame({ children, testID = 'canvas-frame' }: CanvasFrameProps) {
  return (
    <View
      testID={testID}
      className="aspect-square w-full overflow-hidden rounded-option border-[1.5px] border-pink-200 bg-cream"
    >
      {children}
    </View>
  );
}

export interface ColorButtonProps {
  readonly colorId: StrokeColorId;
  readonly selected: boolean;
  readonly onPress: (colorId: StrokeColorId) => void;
  readonly testID?: string;
}

// Tombol pilihan warna goresan 40 dp di dalam area sentuh 48 dp dengan cincin pink-500 saat terpilih.
export function ColorButton({ colorId, selected, onPress, testID }: ColorButtonProps) {
  return (
    <Pressable
      testID={testID ?? `color-button-${colorId}`}
      onPress={() => onPress(colorId)}
      accessibilityRole="radio"
      accessibilityLabel={COPY.accessibility.colorSwatch(colorId, selected)}
      accessibilityState={{ selected }}
      className="h-[48px] w-[48px] items-center justify-center"
    >
      <View
        className={`h-[40px] w-[40px] items-center justify-center rounded-full ${
          selected ? 'border-[3px] border-pink-500 p-0.5' : ''
        }`.trim()}
      >
        <View className={`h-full w-full rounded-full ${STROKE_BG_CLASSES[colorId]}`} />
      </View>
    </Pressable>
  );
}

export interface BrushButtonProps {
  readonly size: 'thin' | 'thick';
  readonly selected: boolean;
  readonly onPress: (size: 'thin' | 'thick') => void;
  readonly testID?: string;
}

// Tombol ukuran kuas tipis atau tebal 48 dp dengan garis tepi pink-500 saat terpilih.
export function BrushButton({ size, selected, onPress, testID }: BrushButtonProps) {
  return (
    <Pressable
      testID={testID ?? `brush-button-${size}`}
      onPress={() => onPress(size)}
      accessibilityRole="radio"
      accessibilityLabel={COPY.accessibility.brushSize(size)}
      accessibilityState={{ selected }}
      className={`h-[48px] w-[48px] items-center justify-center rounded-full bg-pink-100 ${
        selected ? 'border-[3px] border-pink-500' : ''
      }`.trim()}
    >
      <View
        className={`rounded-full bg-plum-900 ${size === 'thin' ? 'h-[8px] w-[8px]' : 'h-[18px] w-[18px]'}`}
      />
    </Pressable>
  );
}

export type DoodleReaction = 'cute' | 'lol' | 'masterpiece';

export interface ReactionButtonProps {
  readonly reaction: DoodleReaction;
  readonly selected: boolean;
  readonly onPress: (reaction: DoodleReaction) => void;
  readonly testID?: string;
}

// Tombol pil reaksi Doodle Date setinggi 44 dp.
export function ReactionButton({ reaction, selected, onPress, testID }: ReactionButtonProps) {
  const label = COPY.modes.doodleDate.reactions[reaction];
  return (
    <Pressable
      testID={testID ?? `reaction-button-${reaction}`}
      onPress={() => onPress(reaction)}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      className={`h-[44px] flex-1 items-center justify-center rounded-full px-3 ${
        selected ? 'border-2 border-pink-500 bg-pink-200' : 'border border-pink-200 bg-cream'
      }`}
    >
      <Text variant="bodyBold" numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

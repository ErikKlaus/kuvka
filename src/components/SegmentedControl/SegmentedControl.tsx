import { Pressable, View } from 'react-native';

import { Text } from '@components/Text/Text';
import { playSound } from '@utils/soundEffects';

export interface SegmentedOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SegmentedControlProps<T extends string | number> {
  readonly options: readonly SegmentedOption<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
  readonly testID?: string;
}

// Kontrol pilihan pil setinggi 44 dp dengan dukungan opsi nonaktif.
export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  testID = 'segmented-control',
}: SegmentedControlProps<T>) {
  return (
    <View
      testID={testID}
      accessibilityRole="radiogroup"
      className="h-[44px] w-full flex-row items-center rounded-full bg-pink-100 p-1"
    >
      {options.map((option) => {
        const isSelected = option.value === value;
        const isDisabled = Boolean(option.disabled);
        return (
          <Pressable
            key={String(option.value)}
            testID={`${testID}-option-${String(option.value)}`}
            disabled={isDisabled}
            onPress={() => {
              if (isDisabled) return;
              playSound('toggle');
              onChange(option.value);
            }}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: isSelected, disabled: isDisabled }}
            className={`h-full flex-1 items-center justify-center rounded-full px-2 ${
              isSelected ? 'bg-cream border border-pink-300' : ''
            } ${isDisabled ? 'opacity-40' : ''}`.trim()}
          >
            <Text variant="chip" numberOfLines={1}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

import { Pressable, View } from 'react-native';

import { playSound } from '@utils/soundEffects';

export interface SwitchProps {
  readonly value: boolean;
  readonly onValueChange: (next: boolean) => void;
  readonly accessibilityLabel: string;
  readonly disabled?: boolean;
  readonly testID?: string;
}

// Sakelar pil 52 kali 32 dp di dalam area sentuh 48 dp.
export function Switch({
  value,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  testID = 'kuvka-switch',
}: SwitchProps) {
  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={() => {
        if (disabled) return;
        playSound('toggle');
        onValueChange(!value);
      }}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      className={`min-h-[48px] min-w-[52px] items-center justify-center ${disabled ? 'opacity-50' : ''}`.trim()}
    >
      <View
        className={`h-[32px] w-[52px] flex-row items-center rounded-full p-1 ${
          value ? 'bg-pink-400 justify-end' : 'bg-pink-100 justify-start'
        }`}
      >
        <View className="h-[24px] w-[24px] rounded-full bg-cream" />
      </View>
    </Pressable>
  );
}

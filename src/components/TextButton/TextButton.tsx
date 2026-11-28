import { Pressable } from 'react-native';

import { Text } from '@components/Text/Text';

export interface TextButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly accessibilityLabel: string;
  readonly disabled?: boolean;
  readonly testID?: string;
}

// Tombol teks tanpa latar dengan target sentuh minimal 48 dp.
export function TextButton({
  label,
  onPress,
  accessibilityLabel,
  disabled = false,
  testID,
}: TextButtonProps) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      className={`min-h-[48px] min-w-[48px] items-center justify-center px-3 ${disabled ? 'opacity-50' : ''}`.trim()}
    >
      <Text variant="bodyBold" className="underline">
        {label}
      </Text>
    </Pressable>
  );
}

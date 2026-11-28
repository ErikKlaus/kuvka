import { Pressable } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import type { IconName } from '@components/Icon/Icon';

export interface IconButtonProps {
  readonly icon: IconName;
  readonly onPress: () => void;
  readonly accessibilityLabel: string;
  readonly disabled?: boolean;
  readonly testID?: string;
}

// Tombol ikon lingkaran 48 kali 48 dp berlatar pink-100 dengan label aksesibilitas wajib.
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  disabled = false,
  testID,
}: IconButtonProps) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      className={`h-[48px] w-[48px] items-center justify-center rounded-full bg-pink-100 ${disabled ? 'opacity-50' : ''}`.trim()}
    >
      <Icon name={icon} />
    </Pressable>
  );
}

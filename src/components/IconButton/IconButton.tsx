import { Pressable } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import type { IconName } from '@components/Icon/Icon';
import { playSound } from '@utils/soundEffects';
import type { SoundEffectName } from '@utils/soundEffects';

export interface IconButtonProps {
  readonly icon: IconName;
  readonly onPress: () => void;
  readonly accessibilityLabel: string;
  readonly sound?: SoundEffectName;
  readonly disabled?: boolean;
  readonly testID?: string;
}

// Tombol ikon lingkaran 48 kali 48 dp berlatar pink-100 dengan label aksesibilitas wajib.
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  sound,
  disabled = false,
  testID,
}: IconButtonProps) {
  const handlePress = () => {
    if (disabled) return;
    playSound(sound ?? (icon === 'back' || icon === 'close' ? 'back' : 'tap'));
    onPress();
  };

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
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

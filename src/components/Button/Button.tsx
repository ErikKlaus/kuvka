import { Pressable, View } from 'react-native';

import { LoadingDots } from '@components/LoadingDots/LoadingDots';
import { Text } from '@components/Text/Text';
import { usePressScale } from '@hooks/usePressScale';
import { playSound } from '@utils/soundEffects';
import type { SoundEffectName } from '@utils/soundEffects';

export type ButtonVariant = 'primary' | 'secondary' | 'heroLight' | 'danger';

export interface ButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly variant?: ButtonVariant;
  readonly sound?: SoundEffectName;
  readonly compact?: boolean;
  readonly loading?: boolean;
  readonly disabled?: boolean;
  readonly accessibilityLabel?: string;
  readonly testID?: string;
}

const SURFACE_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-pink-400 border-0',
  secondary: 'bg-cream border-2 border-pink-300',
  heroLight: 'bg-white border-2 border-pink-200',
  danger: 'bg-white border-2 border-danger',
};

const SHADOW_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-pink-500',
  secondary: 'bg-pink-200',
  heroLight: 'bg-mint-shadow',
  danger: 'bg-pink-200',
};

// Tombol pil Kuvka dengan bayangan padat 5 px tanpa animasi dan pengunci tekan saat memuat.
export function Button({
  label,
  onPress,
  variant = 'primary',
  sound,
  compact = false,
  loading = false,
  disabled = false,
  accessibilityLabel,
  testID,
}: ButtonProps) {
  const { isPressed, onPressIn, onPressOut } = usePressScale();
  const isBlocked = disabled || loading;

  const handlePress = () => {
    if (isBlocked) return;
    playSound(sound ?? (variant === 'primary' ? 'primary' : 'tap'));
    onPress();
  };

  return (
    <View className={`relative w-full pb-[5px] ${disabled ? 'opacity-50' : ''}`.trim()}>
      {!disabled && (
        <View
          testID={testID ? `${testID}-shadow` : 'button-shadow'}
          pointerEvents="none"
          className={`absolute bottom-0 left-0 right-0 top-[5px] rounded-full ${SHADOW_CLASSES[variant]}`}
        />
      )}
      <Pressable
        testID={testID}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={isBlocked}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: isBlocked, busy: loading }}
        className={`h-[56px] w-full flex-row items-center justify-center rounded-full ${compact ? 'px-3' : 'px-4'} ${SURFACE_CLASSES[variant]} ${isPressed && !isBlocked ? 'translate-y-[5px]' : ''}`.trim()}
      >
        {loading ? (
          <LoadingDots />
        ) : (
          <Text
            variant="button"
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
            className={`text-center ${compact ? 'text-[17px] leading-[20px]' : ''}`.trim()}
          >
            {label}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

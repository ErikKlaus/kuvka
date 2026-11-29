import { Pressable, View } from 'react-native';

import { ShapeBuddy } from '@components/ShapeBuddy/ShapeBuddy';
import { Text } from '@components/Text/Text';
import { ModeVisuals } from '@constants/design/modeVisuals';
import type { ModeIdValue } from '@constants/design/modeVisuals';
import { MODE_RULES } from '@game/modeRules';
import { playSound } from '@utils/soundEffects';

export interface ModeCardProps {
  readonly mode: ModeIdValue;
  readonly selected?: boolean;
  readonly orderBadge?: number;
  readonly disabled?: boolean;
  readonly onPress?: (mode: ModeIdValue) => void;
  readonly testID?: string;
}

// Ringkas syarat jumlah peserta mode menjadi label pendek. O(1)
export function formatPlayerRequirement(mode: ModeIdValue): string {
  const counts = MODE_RULES[mode].allowedPlayerCounts;
  if (counts.length === 1) return `${counts[0]} pemain`;
  if (counts.length === 2) return `${counts[0]} atau ${counts[1]} pemain`;
  return `${counts[0]}-${counts[counts.length - 1]} pemain`;
}

// Kartu pemilih mode 140 kali 160 dp dengan shape buddy, nomor urutan playlist, nama mode, dan syarat peserta.
export function ModeCard({
  mode,
  selected = false,
  orderBadge,
  disabled = false,
  onPress,
  testID,
}: ModeCardProps) {
  const visual = ModeVisuals[mode];
  const requirement = formatPlayerRequirement(mode);

  return (
    <Pressable
      testID={testID ?? `mode-card-${mode}`}
      disabled={disabled}
      onPress={() => {
        if (disabled) return;
        playSound('select');
        onPress?.(mode);
      }}
      accessibilityRole="button"
      accessibilityLabel={`${visual.shortLabel}, ${requirement}`}
      accessibilityState={{ selected, disabled }}
      className={`relative h-[160px] w-[140px] items-center justify-between rounded-card p-3.5 ${
        selected ? 'border-[3px] border-pink-500 bg-pink-200' : 'border-2 border-pink-200 bg-cream'
      } ${disabled ? 'opacity-50' : ''}`.trim()}
    >
      {orderBadge !== undefined ? (
        <View
          testID={`mode-order-${mode}`}
          className="absolute right-2 top-2 h-6 min-w-[24px] items-center justify-center rounded-full bg-pink-500 px-1.5"
        >
          <Text variant="caption" className="font-bold text-cream">
            {`#${orderBadge}`}
          </Text>
        </View>
      ) : null}
      <ShapeBuddy mode={mode} size={48} />
      <Text variant="bodyBold" numberOfLines={2} className="text-center">
        {visual.shortLabel}
      </Text>
      <Text variant="caption" tone="secondary" testID={`mode-req-${mode}`}>
        {requirement}
      </Text>
    </Pressable>
  );
}

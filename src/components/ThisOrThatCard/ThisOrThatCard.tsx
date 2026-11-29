import { Pressable, View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { playSound } from '@utils/soundEffects';

export interface ThisOrThatOption {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
}

export interface ThisOrThatCardProps {
  readonly first: ThisOrThatOption;
  readonly second: ThisOrThatOption;
  readonly selectedId?: string | null;
  readonly isStudyCase?: boolean;
  readonly disabled?: boolean;
  readonly onSelect: (id: string) => void;
}

// Dua kartu pilihan bertumpuk untuk mode This or That dengan cip "or" di tengah.
export function ThisOrThatCard({
  first,
  second,
  selectedId = null,
  isStudyCase = false,
  disabled = false,
  onSelect,
}: ThisOrThatCardProps) {
  const heightClass = isStudyCase ? 'min-h-[150px]' : 'min-h-[120px]';

  const renderCard = (option: ThisOrThatOption, testId: string) => {
    const isSelected = selectedId === option.id;
    return (
      <Pressable
        testID={testId}
        disabled={disabled}
        onPress={() => {
          if (disabled) return;
          playSound('select');
          onSelect(option.id);
        }}
        accessibilityRole="button"
        accessibilityLabel={option.title}
        accessibilityState={{ disabled, selected: isSelected }}
        className={`w-full items-center justify-center rounded-this-or-that px-5 py-4 ${heightClass} ${
          isSelected
            ? 'border-[3px] border-pink-500 bg-pink-200'
            : 'border-2 border-pink-200 bg-cream'
        } ${disabled ? 'opacity-50' : ''}`.trim()}
      >
        <Text variant={isStudyCase ? 'title' : 'display'} className="text-center">
          {option.title}
        </Text>
        {option.description ? (
          <Text variant="body" tone="secondary" numberOfLines={3} className="mt-2 text-center">
            {option.description}
          </Text>
        ) : null}
      </Pressable>
    );
  };

  return (
    <View className="relative w-full items-center gap-4">
      {renderCard(first, 'this-or-that-first')}
      <View
        testID="this-or-that-or-chip"
        className="z-10 -my-7 h-[44px] w-[44px] items-center justify-center rounded-full border-2 border-pink-300 bg-pink-100"
      >
        <Text variant="bodyBold">{COPY.modes.thisOrThat.or}</Text>
      </View>
      {renderCard(second, 'this-or-that-second')}
    </View>
  );
}

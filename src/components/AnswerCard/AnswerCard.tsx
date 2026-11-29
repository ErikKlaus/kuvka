import { Pressable, View } from 'react-native';

import { Icon } from '@components/Icon/Icon';
import { LoadingDots } from '@components/LoadingDots/LoadingDots';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { usePressScale } from '@hooks/usePressScale';
import { TOKENS } from '@theme/tokens';
import { playSound } from '@utils/soundEffects';

export type AnswerCardState =
  'default' | 'selected' | 'correct' | 'incorrect' | 'disabled' | 'loading';

export type AnswerBadge = 'A' | 'B' | 'C' | 'D';

export interface AnswerCardProps {
  readonly badge: AnswerBadge;
  readonly label: string;
  readonly state?: AnswerCardState;
  readonly isStudyCase?: boolean;
  readonly onPress?: () => void;
  readonly testID?: string;
}

const CONTAINER_STATE_CLASSES: Record<AnswerCardState, string> = {
  default: 'bg-cream border-[1.5px] border-pink-200',
  selected: 'bg-pink-200 border-[3px] border-pink-500',
  correct: 'bg-mint-correct border-[3px] border-success',
  incorrect: 'bg-pink-50 border-2 border-dashed border-dashed-border',
  disabled: 'bg-cream border-[1.5px] border-pink-200 opacity-50',
  loading: 'bg-pink-200 border-[3px] border-pink-500',
};

// Kartu jawaban kuis dengan enam keadaan, lencana A sampai D, dan varian Study Case.
export function AnswerCard({
  badge,
  label,
  state = 'default',
  isStudyCase = false,
  onPress,
  testID,
}: AnswerCardProps) {
  const { isPressed, onPressIn, onPressOut } = usePressScale();
  const isDisabled = state === 'disabled' || state === 'loading';
  const isSelected = state === 'selected' || state === 'loading';

  const handlePress = () => {
    if (isDisabled || !onPress) return;
    playSound('select');
    onPress();
  };

  return (
    <Pressable
      testID={testID ?? `answer-card-${badge}`}
      onPress={isDisabled || !onPress ? undefined : handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={COPY.accessibility.answerOption(badge, label, isSelected)}
      accessibilityState={{ disabled: isDisabled, selected: isSelected, busy: state === 'loading' }}
      className={`min-h-[64px] w-full flex-row rounded-option px-4 py-3 ${isStudyCase ? 'items-start' : 'items-center'} ${CONTAINER_STATE_CLASSES[state]} ${isPressed && !isDisabled ? 'scale-[0.97]' : ''}`.trim()}
    >
      <View
        testID={`answer-badge-${badge}`}
        className={`mr-3.5 items-center justify-center rounded-full bg-pink-100 ${isStudyCase ? 'h-[32px] w-[32px]' : 'h-[36px] w-[36px]'}`}
      >
        <Text variant="bodyBold">{badge}</Text>
      </View>

      <View className="flex-1">
        <Text
          variant="option"
          tone={state === 'incorrect' ? 'secondary' : 'primary'}
          numberOfLines={isStudyCase ? 3 : 2}
        >
          {label}
        </Text>
        {state === 'correct' && (
          <Text variant="caption" className="mt-1">
            {COPY.results.correct}
          </Text>
        )}
      </View>

      <View className={`ml-2 ${isStudyCase ? 'self-start pt-0.5' : 'self-center'}`}>
        {state === 'selected' && <Icon name="check" size={22} />}
        {state === 'correct' && <Icon name="check" size={22} color={TOKENS.palette.success} />}
        {state === 'incorrect' && (
          <Icon name="cross" size={20} color={TOKENS.palette['plum-600']} />
        )}
        {state === 'loading' && <LoadingDots />}
      </View>
    </Pressable>
  );
}

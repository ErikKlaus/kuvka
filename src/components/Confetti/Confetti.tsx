import { View } from 'react-native';

import { PERFORMANCE_BUDGET } from '@constants/app/performance';
import { useReducedMotion } from '@hooks/useReducedMotion';

export interface ConfettiProps {
  readonly count?: number;
  readonly testID?: string;
}

const PARTICLE_CLASSES = [
  'bg-pink-400',
  'bg-butter-300',
  'bg-mint-300',
  'bg-periwinkle-300',
  'bg-lavender-200',
] as const;

// Confetti maksimal 24 partikel untuk momen menang atau match, tidak dirender saat Lite Mode.
export function Confetti({
  count = PERFORMANCE_BUDGET.maxConfettiParticles,
  testID = 'confetti',
}: ConfettiProps) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  const safeCount = Math.min(Math.max(0, count), PERFORMANCE_BUDGET.maxConfettiParticles);

  return (
    <View
      testID={testID}
      pointerEvents="none"
      accessibilityElementsHidden
      className="absolute inset-0 flex-row flex-wrap justify-between p-4"
    >
      {Array.from({ length: safeCount }, (_, index) => (
        <View
          key={index}
          testID={`confetti-particle-${index}`}
          className={`m-2 h-2.5 w-2.5 rounded-sm ${PARTICLE_CLASSES[index % PARTICLE_CLASSES.length]}`}
        />
      ))}
    </View>
  );
}

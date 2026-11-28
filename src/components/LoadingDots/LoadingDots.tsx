import { View } from 'react-native';

import { useReducedMotion } from '@hooks/useReducedMotion';

export interface LoadingDotsProps {
  readonly testID?: string;
}

// Tiga titik penanda memuat yang statis saat Lite Mode atau reduce motion aktif.
export function LoadingDots({ testID = 'loading-dots' }: LoadingDotsProps) {
  const reducedMotion = useReducedMotion();

  return (
    <View
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel="Memuat"
      className="flex-row items-center justify-center gap-1.5"
    >
      <View
        testID="loading-dot-0"
        className={`h-2 w-2 rounded-full bg-plum-900 ${reducedMotion ? 'opacity-100' : 'opacity-90'}`}
      />
      <View
        testID="loading-dot-1"
        className={`h-2 w-2 rounded-full bg-plum-900 ${reducedMotion ? 'opacity-100' : 'opacity-60'}`}
      />
      <View
        testID="loading-dot-2"
        className={`h-2 w-2 rounded-full bg-plum-900 ${reducedMotion ? 'opacity-100' : 'opacity-40'}`}
      />
    </View>
  );
}

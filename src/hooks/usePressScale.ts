import { useCallback, useState } from 'react';

import { ANIMATION_DURATION_MS } from '@constants/app/performance';
import { useReducedMotion } from './useReducedMotion';

export interface PressScaleResult {
  readonly isPressed: boolean;
  readonly scale: number;
  readonly durationMs: number;
  readonly onPressIn: () => void;
  readonly onPressOut: () => void;
}

const DEFAULT_PRESSED_SCALE = 0.97;

// Mengatur skala tekan kartu atau tombol; tanpa animasi saat Lite Mode atau reduce motion.
export function usePressScale(pressedScale = DEFAULT_PRESSED_SCALE): PressScaleResult {
  const reducedMotion = useReducedMotion();
  const [isPressed, setIsPressed] = useState(false);

  const onPressIn = useCallback(() => {
    setIsPressed(true);
  }, []);

  const onPressOut = useCallback(() => {
    setIsPressed(false);
  }, []);

  return {
    isPressed,
    scale: reducedMotion ? 1 : isPressed ? pressedScale : 1,
    durationMs: reducedMotion ? 0 : ANIMATION_DURATION_MS.pressScale,
    onPressIn,
    onPressOut,
  };
}

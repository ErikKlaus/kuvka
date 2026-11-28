import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { useTheme } from '@theme/ThemeProvider';

// Mengembalikan true bila reduce motion sistem aktif atau Lite Mode menyala.
export function useReducedMotion(): boolean {
  const { isLiteMode } = useTheme();
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setSystemReduced(enabled);
      })
      .catch(() => {
        if (active) setSystemReduced(false);
      });

    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      if (active) setSystemReduced(enabled);
    });

    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return isLiteMode || systemReduced;
}

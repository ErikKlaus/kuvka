import { AccessibilityInfo } from 'react-native';
import * as Device from 'expo-device';

import { shouldEnableLiteMode } from '@constants/app/performance';

export { shouldEnableLiteMode };

// Deteksi otomatis Lite Mode dari memori perangkat, tahun kelas, dan kurangi gerak. O(1)
export async function detectLiteMode(): Promise<boolean> {
  let isReduceMotion = false;
  try {
    isReduceMotion = await AccessibilityInfo.isReduceMotionEnabled();
  } catch {
    isReduceMotion = false;
  }

  let yearClass: number | null = null;
  try {
    yearClass = await Device.getDeviceTypeAsync().then(() => Device.deviceYearClass ?? null);
  } catch {
    yearClass = Device.deviceYearClass ?? null;
  }

  const memoryBytes = Device.totalMemory ?? null;
  return shouldEnableLiteMode(memoryBytes, yearClass, isReduceMotion);
}

import { Colors } from '@/constants/theme';

// Kembalikan palet terang, karena Kuvka tidak punya mode gelap. O(1)
export function useTheme() {
  return Colors.light;
}

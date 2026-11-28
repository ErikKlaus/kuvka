// Pilih transisi layar Expo Router sesuai status Lite Mode (tanpa animasi pada Lite Mode). O(1)
export function getScreenAnimation(isLiteMode: boolean): 'none' | 'fade' {
  return isLiteMode ? 'none' : 'fade';
}

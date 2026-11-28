import { View } from 'react-native';

import { useTheme } from '@theme/ThemeProvider';

export type HeroBlobsVariant = 'login' | 'countdown' | 'finalResult';

export interface HeroBlobsProps {
  readonly variant?: HeroBlobsVariant;
  readonly testID?: string;
}

// Dua sampai tiga blob lingkaran bernada pink untuk latar layar hero tanpa berkas gambar.
export function HeroBlobs({ variant = 'login', testID = 'hero-blobs' }: HeroBlobsProps) {
  const { isLiteMode } = useTheme();

  return (
    <View
      testID={testID}
      pointerEvents="none"
      accessibilityElementsHidden
      className="absolute inset-0 overflow-hidden"
    >
      {variant === 'login' && (
        <>
          <View
            testID="hero-blob-0"
            className="absolute -left-[120px] -top-[90px] h-[300px] w-[300px] rounded-full bg-hero-blob"
          />
          <View
            testID="hero-blob-1"
            className="absolute -right-[80px] top-[190px] h-[200px] w-[200px] rounded-full bg-hero-blob"
          />
        </>
      )}
      {variant === 'finalResult' && (
        <>
          <View
            testID="hero-blob-0"
            className="absolute -right-[110px] -top-[90px] h-[280px] w-[280px] rounded-full bg-hero-blob"
          />
          <View
            testID="hero-blob-1"
            className="absolute -left-[90px] top-[220px] h-[200px] w-[200px] rounded-full bg-hero-blob"
          />
        </>
      )}
      {variant === 'countdown' && (
        <>
          <View
            testID="hero-blob-0"
            className="absolute -left-[130px] -top-[100px] h-[320px] w-[320px] rounded-full bg-hero-blob"
          />
          <View
            testID="hero-blob-1"
            className={`absolute -right-[100px] bottom-[80px] h-[240px] w-[240px] rounded-full bg-hero-blob ${isLiteMode ? 'opacity-100' : 'opacity-95'}`}
          />
        </>
      )}
    </View>
  );
}

import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HeroBlobs } from '@components/HeroBlobs/HeroBlobs';
import type { HeroBlobsVariant } from '@components/HeroBlobs/HeroBlobs';

export type ScreenVariant = 'default' | 'hero';

export interface ScreenContainerProps {
  readonly children: ReactNode;
  readonly variant?: ScreenVariant;
  readonly blobVariant?: HeroBlobsVariant;
  readonly className?: string;
  readonly testID?: string;
}

// Pembungkus layar standar dengan area aman dan varian hero berlatar pink-200 serta blob.
export function ScreenContainer({
  children,
  variant = 'default',
  blobVariant = 'login',
  className = '',
  testID = 'screen-container',
}: ScreenContainerProps) {
  const bgClass = variant === 'hero' ? 'bg-pink-200' : 'bg-pink-50';

  return (
    <SafeAreaView testID={testID} className={`flex-1 ${bgClass}`}>
      {variant === 'hero' && <HeroBlobs variant={blobVariant} />}
      <View className={`w-full max-w-[480px] flex-1 self-center px-5 ${className}`.trim()}>
        {children}
      </View>
    </SafeAreaView>
  );
}

import { View } from 'react-native';

import { IconButton } from '@components/IconButton/IconButton';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export type BannerTone = 'butter' | 'periwinkle' | 'danger';

export interface BannerProps {
  readonly message: string;
  readonly tone?: BannerTone;
  readonly role?: 'status' | 'alert';
  readonly onDismiss?: () => void;
  readonly testID?: string;
}

const BANNER_CLASSES: Record<BannerTone, string> = {
  butter: 'bg-butter-300 border-0',
  periwinkle: 'bg-periwinkle-300 border-0',
  danger: 'bg-cream border-2 border-danger',
};

// Spanduk status yang dapat ditutup dengan varian butter, periwinkle, dan danger.
export function Banner({
  message,
  tone = 'butter',
  role = tone === 'danger' ? 'alert' : 'status',
  onDismiss,
  testID = 'kuvka-banner',
}: BannerProps) {
  return (
    <View
      testID={testID}
      role={role}
      accessibilityRole={role === 'alert' ? 'alert' : 'text'}
      className={`w-full flex-row items-center justify-between rounded-card px-4 py-3 ${BANNER_CLASSES[tone]}`}
    >
      <Text variant="bodyBold" className="flex-1 pr-2">
        {message}
      </Text>
      {onDismiss ? (
        <IconButton
          icon="close"
          onPress={onDismiss}
          accessibilityLabel={COPY.accessibility.closeButton}
          testID={`${testID}-close`}
        />
      ) : null}
    </View>
  );
}

export interface ToastProps {
  readonly message: string;
  readonly visible: boolean;
  readonly testID?: string;
}

// Toast singkat di bagian atas atau bawah layar setelah aksi berhasil.
export function Toast({ message, visible, testID = 'kuvka-toast' }: ToastProps) {
  if (!visible) return null;
  return (
    <View
      testID={testID}
      role="status"
      accessibilityRole="text"
      className="self-center rounded-full border border-pink-200 bg-cream px-5 py-3"
    >
      <Text variant="bodyBold">{message}</Text>
    </View>
  );
}

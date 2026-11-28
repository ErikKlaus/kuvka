import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface PaginationErrorRowProps {
  readonly message?: string;
  readonly onRetry: () => void;
  readonly testID?: string;
}

// Baris galat paginasi di akhir daftar dengan tombol Coba Lagi.
export function PaginationErrorRow({
  message = 'Belum bisa muat halaman berikutnya.',
  onRetry,
  testID = 'pagination-error-row',
}: PaginationErrorRowProps) {
  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      className="w-full items-center gap-3 rounded-card border border-pink-200 bg-cream p-4"
    >
      <Text variant="caption" tone="secondary" className="text-center">
        {message}
      </Text>
      <Button label={COPY.serverError.retry} variant="secondary" onPress={onRetry} />
    </View>
  );
}

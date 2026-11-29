import { View } from 'react-native';

import { BottomSheet } from '@components/BottomSheet/BottomSheet';
import { Button } from '@components/Button/Button';
import { Text } from '@components/Text/Text';

export interface ConfirmDialogProps {
  readonly visible: boolean;
  readonly title: string;
  readonly body: string;
  readonly safeLabel: string;
  readonly destructiveLabel: string;
  readonly onSafe: () => void;
  readonly onDestructive: () => void;
  readonly testID?: string;
}

// Dialog konfirmasi aksi permanen dengan tombol aman sebagai aksi utama.
export function ConfirmDialog({
  visible,
  title,
  body,
  safeLabel,
  destructiveLabel,
  onSafe,
  onDestructive,
  testID = 'confirm-dialog',
}: ConfirmDialogProps) {
  return (
    <BottomSheet visible={visible} title={title} onClose={onSafe} testID={testID}>
      <View accessibilityRole="alert" className="w-full gap-4">
        <Text variant="body" tone="secondary" className="text-center">
          {body}
        </Text>
        <View className="mt-2 gap-3">
          <Button
            label={safeLabel}
            onPress={onSafe}
            variant="primary"
            sound="back"
            testID="confirm-safe-btn"
          />
          <Button
            label={destructiveLabel}
            onPress={onDestructive}
            variant="danger"
            sound="danger"
            testID="confirm-destructive-btn"
          />
        </View>
      </View>
    </BottomSheet>
  );
}

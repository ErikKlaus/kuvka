import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { BackHandler, Modal, Platform, Pressable, View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface BottomSheetProps {
  readonly visible: boolean;
  readonly title?: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
  readonly testID?: string;
}

// Lembar bawah beradius atas 32 dp dengan backdrop scrim penuh layar dan bayangan elevasi lembut.
export function BottomSheet({
  visible,
  title,
  onClose,
  children,
  testID = 'bottom-sheet',
}: BottomSheetProps) {
  useEffect(() => {
    if (!visible) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => {
      sub.remove();
    };
  }, [visible, onClose]);

  if (!visible) return null;

  const content = (
    <View
      testID={testID}
      className={
        Platform.OS === 'web'
          ? 'fixed inset-0 z-[999] flex-1 items-center justify-end bg-plum-900/45'
          : 'flex-1 justify-end bg-plum-900/45'
      }
    >
      <Pressable
        testID={`${testID}-backdrop`}
        accessibilityLabel={COPY.accessibility.closeButton}
        onPress={onClose}
        className="w-full flex-1"
      />
      <View className="mx-auto w-full max-w-[480px] rounded-t-sheet border-t-2 border-pink-200 bg-cream px-5 pb-8 pt-3 shadow-2xl">
        <View className="mb-3 h-[5px] w-[48px] self-center rounded-full bg-pink-200" />
        {title ? (
          <Text variant="title" className="mb-4 text-center">
            {title}
          </Text>
        ) : null}
        {children}
      </View>
    </View>
  );

  if (Platform.OS === 'web') {
    return content;
  }

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      {content}
    </Modal>
  );
}

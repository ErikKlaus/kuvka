import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { BackHandler, Modal, Platform, Pressable, View } from 'react-native';
import type { ViewStyle } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface BottomSheetProps {
  readonly visible: boolean;
  readonly title?: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
  readonly testID?: string;
}

const NATIVE_OVERLAY_STYLE: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  backgroundColor: 'rgba(74, 29, 53, 0.45)',
};

const WEB_OVERLAY_STYLE = {
  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 999,
  justifyContent: 'flex-end',
  alignItems: 'center',
  backgroundColor: 'rgba(74, 29, 53, 0.45)',
} as unknown as ViewStyle;

const SHEET_ELEVATION_STYLE =
  Platform.OS === 'web'
    ? ({
        width: '100%',
        maxWidth: 480,
        alignSelf: 'center',
        boxShadow: '0px -12px 36px rgba(74, 29, 53, 0.22)',
      } as unknown as ViewStyle)
    : ({
        width: '100%',
        shadowColor: '#4A1D35',
        shadowOpacity: 0.22,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: -8 },
        elevation: 16,
      } satisfies ViewStyle);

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
      style={Platform.OS === 'web' ? WEB_OVERLAY_STYLE : NATIVE_OVERLAY_STYLE}
      className="flex-1 justify-end"
    >
      <Pressable
        testID={`${testID}-backdrop`}
        accessibilityLabel={COPY.accessibility.closeButton}
        onPress={onClose}
        className="w-full flex-1"
      />
      <View
        style={SHEET_ELEVATION_STYLE}
        className="mx-auto w-full max-w-[480px] rounded-t-sheet border-t-2 border-pink-200 bg-cream px-5 pb-8 pt-3"
      >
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

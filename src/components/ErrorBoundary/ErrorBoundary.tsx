import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface ErrorBoundaryProps {
  readonly children: ReactNode;
  readonly onRetry?: () => void;
  readonly onGoHome?: () => void;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

// Penangkap galat akar yang menampilkan layar fallback Kuvi kaget lembut dengan tombol Coba Lagi dan Balik ke Home.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Galat ditangani oleh layar fallback tanpa mencetak informasi sensitif.
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false });
    this.props.onRetry?.();
  };

  override render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <ScreenContainer variant="default" testID="error-boundary-fallback">
        <View className="flex-1 items-center justify-center gap-4 px-2">
          <Kuvi pose="softShock" size={160} />
          <Text variant="title" className="text-center">
            {COPY.serverError.title}
          </Text>
          <Text variant="body" tone="secondary" className="text-center">
            {COPY.serverError.body}
          </Text>
          <View className="mt-4 w-full gap-3">
            <Button
              label={COPY.serverError.retry}
              onPress={this.handleRetry}
              variant="primary"
              testID="error-retry-btn"
            />
            <Button
              label={COPY.serverError.home}
              onPress={() => this.props.onGoHome?.()}
              variant="secondary"
              testID="error-home-btn"
            />
          </View>
          <Text variant="caption" tone="secondary" className="mt-2">
            {COPY.serverError.codeLabel('SERVER_ERROR')}
          </Text>
        </View>
      </ScreenContainer>
    );
  }
}

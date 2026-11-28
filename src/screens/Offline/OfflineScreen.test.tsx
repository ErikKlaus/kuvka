import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { OfflineScreen } from './OfflineScreen';

describe('OfflineScreen', () => {
  it('renders offline state and triggers retry', async () => {
    const onRetry = jest.fn();
    await render(<OfflineScreen onRetry={onRetry} />);

    expect(screen.getByText(COPY.offline.title)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('offline-retry-btn'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

import { fireEvent, render, screen } from '@testing-library/react-native';

import { Banner, Toast } from './Banner';

describe('Banner and Toast', () => {
  it('dismisses on close press', async () => {
    const onDismiss = jest.fn();
    await render(
      <Banner message="Bot nggak bisa ikut di mode ini" tone="periwinkle" onDismiss={onDismiss} />,
    );

    expect(screen.getByText('Bot nggak bisa ikut di mode ini')).toBeTruthy();
    fireEvent.press(screen.getByTestId('kuvka-banner-close'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('renders toast when visible', async () => {
    await render(<Toast message="Kode udah kesalin" visible />);
    expect(screen.getByText('Kode udah kesalin')).toBeTruthy();
  });
});

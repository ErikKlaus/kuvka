import { render } from '@testing-library/react-native';

import { ConnectionBanner } from './ConnectionBanner';

describe('ConnectionBanner', () => {
  it('menampilkan banner Reconnecting saat putus koneksi dan banner away saat pemain terputus', async () => {
    const { getByText, rerender } = await render(<ConnectionBanner isReconnecting />);
    expect(getByText('Koneksi terputus. Reconnecting…')).toBeTruthy();

    await rerender(<ConnectionBanner awayPlayerName="Dina" awayCountdownSeconds={25} />);
    expect(getByText('Dina lagi away (25 dtk)')).toBeTruthy();
  });
});

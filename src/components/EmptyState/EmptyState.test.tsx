import { fireEvent, render } from '@testing-library/react-native';

import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('menampilkan judul, isi, dan menjalankan tombol CTA', async () => {
    const onPressCta = jest.fn();
    const { getByText } = await render(
      <EmptyState
        title="Belum ada gambar"
        body="Yuk main Doodle Date dulu."
        ctaLabel="Buat Room"
        onPressCta={onPressCta}
      />,
    );

    expect(getByText('Belum ada gambar')).toBeTruthy();
    await fireEvent.press(getByText('Buat Room'));
    expect(onPressCta).toHaveBeenCalledTimes(1);
  });
});

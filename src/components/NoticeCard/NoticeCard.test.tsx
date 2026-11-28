import { fireEvent, render } from '@testing-library/react-native';

import { NoticeCard } from './NoticeCard';

describe('NoticeCard', () => {
  it('merender judul, isi, kode opsional, dan memanggil aksi utama', async () => {
    const onPrimary = jest.fn();
    const { getByText } = await render(
      <NoticeCard
        title="Ups, ada yang salah"
        body="Coba lagi sebentar lagi ya."
        primaryLabel="Coba Lagi"
        onPrimary={onPrimary}
        code="Kode: SERVER_ERROR"
      />,
    );

    expect(getByText('Ups, ada yang salah')).toBeTruthy();
    expect(getByText('Kode: SERVER_ERROR')).toBeTruthy();
    await fireEvent.press(getByText('Coba Lagi'));
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });
});

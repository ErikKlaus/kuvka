import { fireEvent, render } from '@testing-library/react-native';

import { PaginationErrorRow } from './PaginationErrorRow';

describe('PaginationErrorRow', () => {
  it('merender pesan galat paginasi dan memanggil onRetry saat tombol Coba Lagi ditekan', async () => {
    const onRetry = jest.fn();
    const { getByText } = await render(<PaginationErrorRow onRetry={onRetry} />);

    expect(getByText('Belum bisa muat halaman berikutnya.')).toBeTruthy();
    await fireEvent.press(getByText('Coba Lagi'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

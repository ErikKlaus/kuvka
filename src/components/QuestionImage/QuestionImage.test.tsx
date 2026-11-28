import { fireEvent, render } from '@testing-library/react-native';

import { QuestionImage } from './QuestionImage';

describe('QuestionImage', () => {
  it('menampilkan kartu fallback saat gambar soal gagal dimuat', async () => {
    const { getByTestId, getByText } = await render(
      <QuestionImage uri="https://assets.example.com/broken.png" />,
    );

    await fireEvent(getByTestId('question-image'), 'error');
    expect(getByTestId('question-image-fallback')).toBeTruthy();
    expect(getByText('Gambarnya belum kebuka. Kamu tetap bisa lanjut jawab ya.')).toBeTruthy();
  });
});

import { fireEvent, render, screen } from '@testing-library/react-native';

import { KnowYourPartnerView } from './KnowYourPartnerView';

const CHOICES = [
  { id: 'c1', text: 'Dipeluk' },
  { id: 'c2', text: 'Ditemenin ngobrol' },
  { id: 'c3', text: 'Dikasih me time' },
  { id: 'c4', text: 'Dibeliin makanan' },
];

describe('KnowYourPartnerView', () => {
  it('merender dua bagian, menonaktifkan tombol sampai keduanya dipilih, lalu mengunci dua jawaban', async () => {
    const onSubmitDualAnswers = jest.fn();
    await render(
      <KnowYourPartnerView
        partnerName="Sari"
        myQuestionText="Kalau lagi bad mood, kamu paling butuh apa?"
        partnerQuestionText="Kalau lagi bad mood, Sari paling butuh apa?"
        choices={CHOICES}
        onSubmitDualAnswers={onSubmitDualAnswers}
      />,
    );

    expect(screen.getByText('Jawaban Kamu')).toBeTruthy();
    expect(screen.getByText('Prediksi Jawaban Sari')).toBeTruthy();
    expect(screen.getByText('Kalau lagi bad mood, kamu paling butuh apa?')).toBeTruthy();
    expect(screen.getByText('Kalau lagi bad mood, Sari paling butuh apa?')).toBeTruthy();

    const submitBtn = screen.getByTestId('kyp-submit-btn');
    await fireEvent.press(submitBtn);
    expect(onSubmitDualAnswers).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('kyp-my-card-A'));
    await fireEvent.press(submitBtn);
    expect(onSubmitDualAnswers).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('kyp-guess-card-C'));
    await fireEvent.press(submitBtn);

    expect(onSubmitDualAnswers).toHaveBeenCalledTimes(1);
    expect(onSubmitDualAnswers).toHaveBeenCalledWith('c1', 'c3');
    expect(screen.getByTestId('kyp-locked-status')).toBeTruthy();
    expect(screen.getByText('Locked in!')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('kyp-my-card-B'));
    expect(onSubmitDualAnswers).toHaveBeenCalledTimes(1);
  });

  it('menonaktifkan kartu saat Study Case sedang dibaca atau saat sudah terkunci dari luar', async () => {
    const onSubmitDualAnswers = jest.fn();
    const { rerender } = await render(
      <KnowYourPartnerView
        partnerName="Sari"
        myQuestionText="Langkah pertama kamu?"
        partnerQuestionText="Langkah pertama Sari?"
        choices={CHOICES}
        isStudyCase
        isReading
        onSubmitDualAnswers={onSubmitDualAnswers}
      />,
    );

    await fireEvent.press(screen.getByTestId('kyp-my-card-A'));
    await fireEvent.press(screen.getByTestId('kyp-guess-card-B'));
    await fireEvent.press(screen.getByTestId('kyp-submit-btn'));
    expect(onSubmitDualAnswers).not.toHaveBeenCalled();

    await rerender(
      <KnowYourPartnerView
        partnerName="Sari"
        myQuestionText="Langkah pertama kamu?"
        partnerQuestionText="Langkah pertama Sari?"
        choices={CHOICES}
        isLocked
        onSubmitDualAnswers={onSubmitDualAnswers}
      />,
    );

    expect(screen.getByTestId('kyp-locked-status')).toBeTruthy();
    expect(screen.queryByTestId('kyp-submit-btn')).toBeNull();
  });
});

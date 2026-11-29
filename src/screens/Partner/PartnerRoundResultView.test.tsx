import { render } from '@testing-library/react-native';

import { PartnerRoundResultView } from './PartnerRoundResultView';

describe('PartnerRoundResultView', () => {
  it('menampilkan Perfect Sync saat cocok dua arah dan pesan menenangkan saat Study Case berbeda', async () => {
    const { getByText, rerender } = await render(
      <PartnerRoundResultView
        matched
        isPerfectSync
        myAnswer="Dipeluk"
        partnerName="Sari"
        partnerGuess="Dipeluk"
      />,
    );
    expect(getByText('Perfect Sync!')).toBeTruthy();
    expect(getByText('Perfect Sync! +50')).toBeTruthy();

    await rerender(
      <PartnerRoundResultView
        matched={false}
        myAnswer="Dipeluk"
        partnerName="Sari"
        partnerGuess="Me time"
        isStudyCase
        onHold={jest.fn()}
      />,
    );
    expect(getByText('Jawaban kalian beda, dan itu nggak apa-apa')).toBeTruthy();
    expect(getByText('Tahan dulu')).toBeTruthy();
  });

  it('menampilkan dua kartu perbandingan pada mode dua arah (KYP dan Heart to Heart)', async () => {
    const { getByText, getByTestId } = await render(
      <PartnerRoundResultView
        mode="HEART_TO_HEART"
        matched
        perfectSync
        myAnswer="Dipeluk"
        partnerName="Sari"
        partnerGuess="Dipeluk"
        partnerAnswer="Kulineran"
        myGuess="Kulineran"
        partnerGuessMatched
        myGuessMatched
      />,
    );
    expect(getByText('Perfect Sync! +50')).toBeTruthy();
    expect(getByText('Tentang kamu')).toBeTruthy();
    expect(getByText('Tentang Sari')).toBeTruthy();
    expect(getByText('Pilihan Sari')).toBeTruthy();
    expect(getByText('Tebakan kamu')).toBeTruthy();
    expect(getByTestId('comparison-card-self')).toBeTruthy();
    expect(getByTestId('comparison-card-partner')).toBeTruthy();
  });

  it('menampilkan satu kartu perbandingan selera pada mode This or That', async () => {
    const { getByText, rerender } = await render(
      <PartnerRoundResultView
        mode="THIS_OR_THAT"
        matched
        myAnswer="Pantai"
        partnerName="Sari"
        partnerGuess="Pantai"
        partnerAnswer="Pantai"
      />,
    );
    expect(getByText("It's a Match!")).toBeTruthy();
    expect(getByText('Pilihan kamu')).toBeTruthy();
    expect(getByText('Pilihan Sari')).toBeTruthy();

    await rerender(
      <PartnerRoundResultView
        mode="THIS_OR_THAT"
        matched={false}
        myAnswer="Pantai"
        partnerName="Sari"
        partnerGuess="Gunung"
        partnerAnswer="Gunung"
      />,
    );
    expect(getByText('Beda selera')).toBeTruthy();
  });
});

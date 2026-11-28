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
});

import { fireEvent, render } from '@testing-library/react-native';

import { HeartToHeartView } from './HeartToHeartView';

describe('HeartToHeartView', () => {
  it('merender langkah 1 dan langkah 2 serta meneruskan pilihan jawaban', async () => {
    const onSelect = jest.fn();
    const choices = [
      { id: 'c1', text: 'Dipeluk' },
      { id: 'c2', text: 'Ngobrol' },
    ];
    const { getByText, rerender } = await render(
      <HeartToHeartView
        step={1}
        questionText="Kalau lagi bad mood, kamu paling butuh apa?"
        choices={choices}
        onSelect={onSelect}
      />,
    );

    expect(getByText('Jawaban Kamu')).toBeTruthy();
    await fireEvent.press(getByText('Dipeluk'));
    expect(onSelect).toHaveBeenCalledWith('c1');

    await rerender(
      <HeartToHeartView
        step={2}
        questionText="Kalau lagi bad mood, Sari paling butuh apa?"
        choices={choices}
        onSelect={onSelect}
      />,
    );
    expect(getByText('Tebak Jawaban Pasangan')).toBeTruthy();

    onSelect.mockClear();
    await rerender(
      <HeartToHeartView
        step={2}
        questionText="Kalau lagi bad mood, Sari paling butuh apa?"
        choices={choices}
        selectedChoiceId="c1"
        onSelect={onSelect}
      />,
    );
    await fireEvent.press(getByText('Ngobrol'));
    expect(onSelect).not.toHaveBeenCalled();
  });
});

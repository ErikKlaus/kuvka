import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { QuestionScreen } from './QuestionScreen';

const CHOICES = [
  { id: 'c1', text: 'Merkurius' },
  { id: 'c2', text: 'Venus' },
  { id: 'c3', text: 'Mars' },
  { id: 'c4', text: 'Bumi' },
];

describe('QuestionScreen', () => {
  it('locks the card instantly on tap and shows a plain pink-100 box when image fails', async () => {
    const onSelect = jest.fn();
    const now = Date.now();
    await render(
      <QuestionScreen
        roundNo={1}
        totalRounds={10}
        text="Planet terdekat dari Matahari?"
        choices={CHOICES}
        imageUrl="https://assets.example/flags/jp.svg"
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={onSelect}
      />,
    );

    expect(screen.queryByTestId('mascot-kuvi')).toBeNull();

    await fireEvent.press(screen.getByTestId('answer-card-A'));
    await fireEvent.press(screen.getByTestId('answer-card-B'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('c1');

    await fireEvent(screen.getByTestId('question-image'), 'error');
    expect(screen.getByTestId('question-image-fallback')).toBeTruthy();
  });

  it('blocks taps during Study Case read time and shows Time Up banner', async () => {
    const onSelect = jest.fn();
    const now = Date.now();
    await render(
      <QuestionScreen
        roundNo={2}
        totalRounds={10}
        isStudyCase
        context="Cerita situasi pendek yang butuh waktu baca 6 detik sebelum opsi terbuka."
        text="Langkah paling aman?"
        choices={CHOICES}
        answersOpenMs={now + 6000}
        deadlineMs={now + 36000}
        durationMs={30000}
        onSelectChoice={onSelect}
      />,
    );

    await fireEvent.press(screen.getByTestId('answer-card-A'));
    expect(onSelect).not.toHaveBeenCalled();

    await render(
      <QuestionScreen
        roundNo={2}
        totalRounds={10}
        text="Ibu kota Jepang?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now}
        durationMs={10000}
        isTimeUp
        onSelectChoice={onSelect}
      />,
    );
    expect(screen.getByText(COPY.timeUp.banner)).toBeTruthy();
  });
});

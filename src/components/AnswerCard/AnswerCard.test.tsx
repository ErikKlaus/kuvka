import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { AnswerCard } from './AnswerCard';
import type { AnswerCardState } from './AnswerCard';

describe('AnswerCard', () => {
  it('renders all six states with proper accessibility and interaction', async () => {
    const states: AnswerCardState[] = [
      'default',
      'selected',
      'correct',
      'incorrect',
      'disabled',
      'loading',
    ];

    for (const state of states) {
      const onPress = jest.fn();
      const { unmount } = await render(
        <AnswerCard badge="A" label="Merkurius" state={state} onPress={onPress} />,
      );

      const card = screen.getByTestId('answer-card-A');
      expect(card).toBeTruthy();

      if (state === 'correct') {
        expect(screen.getByText(COPY.results.correct)).toBeTruthy();
      }
      if (state === 'loading') {
        expect(screen.getByTestId('loading-dots')).toBeTruthy();
      }

      await fireEvent.press(card);
      if (state === 'disabled' || state === 'loading') {
        expect(onPress).not.toHaveBeenCalled();
      } else {
        expect(onPress).toHaveBeenCalledTimes(1);
      }
      await unmount();
    }
  });

  it('grows with long option text in Study Case variant', async () => {
    const longOption =
      'Jangan dibuka, blokir nomornya, lalu cek resi di aplikasi resmi supaya akun kamu tetap aman.';
    await render(<AnswerCard badge="B" label={longOption} isStudyCase state="selected" />);

    const textNode = screen.getByText(longOption);
    expect(textNode.props.numberOfLines).toBe(3);
    expect(screen.getByTestId('answer-badge-B')).toBeTruthy();
  });
});

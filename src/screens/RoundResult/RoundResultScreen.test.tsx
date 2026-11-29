import { render, screen } from '@testing-library/react-native';

import { Text } from '@components/Text/Text';

import { RoundResultScreen } from './RoundResultScreen';

describe('RoundResultScreen', () => {
  it('shows plus points, standings, and stacks comparison cards for long answers', async () => {
    await render(
      <RoundResultScreen
        isCorrect
        pointsGained={180}
        correctAnswerText="Merkurius"
        standings={[
          { id: 'p1', name: 'Sari', delta: 180, total: 540 },
          { id: 'p2', name: 'Dimas', delta: 0, total: 320 },
        ]}
        comparison={{
          leftValue: 'Duduk bareng dulu dan sepakatin batas bantuannya',
          rightLabel: 'Tebakan Dimas',
          rightValue: 'Duduk bareng dulu dan sepakatin batas bantuannya',
          matched: true,
          isLongAnswer: true,
        }}
      />,
    );

    expect(screen.getByTestId('round-points-gained').props.children).toBe('+180 pts');
    expect(screen.getByTestId('standing-row-p1')).toBeTruthy();
    expect(screen.getByTestId('correct-answer-card')).toBeTruthy();
    expect(screen.getByTestId('comparison-card').props.className).toContain('flex-col');
  });

  it('menyembunyikan kartu Jawaban bener saat kosong dan merender partnerResultNode serta headerTitle', async () => {
    await render(
      <RoundResultScreen
        isCorrect
        pointsGained={150}
        correctAnswerText="   "
        headerTitle="Perfect Sync!"
        partnerResultNode={<Text testID="custom-partner-node">Partner recap</Text>}
        standings={[
          { id: 'p1', name: 'Sari', delta: 150, total: 350 },
          { id: 'p2', name: 'Dimas', delta: 150, total: 350 },
        ]}
      />,
    );

    expect(screen.queryByTestId('correct-answer-card')).toBeNull();
    expect(screen.getByText('Perfect Sync!')).toBeTruthy();
    expect(screen.getByTestId('custom-partner-node')).toBeTruthy();
  });
});

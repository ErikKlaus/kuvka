import { render, screen } from '@testing-library/react-native';

import { ComparisonCard } from './ComparisonCard';

describe('ComparisonCard', () => {
  it('stacks cards for long answers and shows heart on match', async () => {
    await render(
      <ComparisonCard
        leftValue="Duduk bareng dulu dan sepakatin batas bantuannya"
        rightLabel="Tebakan Dimas"
        rightValue="Duduk bareng dulu dan sepakatin batas bantuannya"
        matched
        stacked
      />,
    );

    const root = screen.getByTestId('comparison-card');
    expect(root.props.className).toContain('flex-col');
    expect(screen.getByTestId('comparison-match-heart')).toBeTruthy();
  });
});

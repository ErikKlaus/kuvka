import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { InfoCard, StatBox } from './StatBox';

describe('StatBox and InfoCard', () => {
  it('renders three stats and lavender info card', async () => {
    await render(
      <>
        <StatBox matches={12} wins={8} synergyPercent={85} />
        <InfoCard title="Paling sering main bareng">
          <Text>Dimas · 7 Match</Text>
        </InfoCard>
      </>,
    );

    expect(screen.getByTestId('stat-match')).toBeTruthy();
    expect(screen.getByTestId('stat-win')).toBeTruthy();
    expect(screen.getByTestId('stat-synergy')).toBeTruthy();
    expect(screen.getByText('85%')).toBeTruthy();
    expect(screen.getByTestId('info-card').props.className).toContain('bg-lavender-200');
  });
});

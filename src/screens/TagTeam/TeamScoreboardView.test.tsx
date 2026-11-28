import { render } from '@testing-library/react-native';

import { TeamScoreboardView } from './TeamScoreboardView';

describe('TeamScoreboardView', () => {
  it('menampilkan skor Team A dan Team B serta status Seri nih! saat imbang', async () => {
    const { getByText, rerender } = await render(
      <TeamScoreboardView
        teamAScore={320}
        teamBScore={280}
        teamANames={['Raka', 'Sari']}
        teamBNames={['Budi', 'Dina']}
      />,
    );
    expect(getByText('Team A unggul!')).toBeTruthy();

    await rerender(
      <TeamScoreboardView
        teamAScore={300}
        teamBScore={300}
        teamANames={['Raka', 'Sari']}
        teamBNames={['Budi', 'Dina']}
      />,
    );
    expect(getByText('Seri nih!')).toBeTruthy();
  });
});

import { render } from '@testing-library/react-native';

import { TagTeamQuestionView } from './TagTeamQuestionView';

describe('TagTeamQuestionView', () => {
  it('menampilkan label giliran aktif dan banner tunggu saat giliran pasangan', async () => {
    const { getByText, rerender } = await render(
      <TagTeamQuestionView isMyTurn teamAScore={250} teamBScore={180} />,
    );
    expect(getByText('Giliran kamu!')).toBeTruthy();
    expect(getByText('Team A: 250')).toBeTruthy();

    await rerender(<TagTeamQuestionView isMyTurn={false} teamAScore={250} teamBScore={180} />);
    expect(getByText('Giliran pasangan')).toBeTruthy();
    expect(getByText(/opsi dinonaktifkan sementara/)).toBeTruthy();
  });
});

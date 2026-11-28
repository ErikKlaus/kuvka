import { render } from '@testing-library/react-native';

import { SurvivalQuestionView } from './SurvivalQuestionView';

describe('SurvivalQuestionView', () => {
  it('menampilkan status nyawa, Last One Standing, dan banner tersisih saat nyawa 0', async () => {
    const { getByText, rerender } = await render(
      <SurvivalQuestionView lives={2} maxLives={3} aliveCount={2} isLastOneStanding />,
    );
    expect(getByText('2 bertahan')).toBeTruthy();
    expect(getByText('Last One Standing')).toBeTruthy();

    await rerender(<SurvivalQuestionView lives={0} maxLives={3} aliveCount={1} />);
    expect(getByText(/Yah, kamu out!/)).toBeTruthy();
  });
});

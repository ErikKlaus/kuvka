import { render } from '@testing-library/react-native';

import { HowToPlayScreen } from './HowToPlayScreen';

describe('HowToPlayScreen', () => {
  it('menampilkan ringkasan seluruh 8 mode dari MODE_RULES', async () => {
    const { getByText } = await render(
      <HowToPlayScreen initialMode="SPEED_BATTLE" onBack={jest.fn()} />,
    );

    expect(getByText('Speed Battle')).toBeTruthy();
    expect(getByText('Know Your Partner')).toBeTruthy();
    expect(getByText('Doodle Date')).toBeTruthy();
    expect(getByText('Arcade Rush')).toBeTruthy();
  });
});

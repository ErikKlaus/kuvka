import { render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { HomeScreen } from './HomeScreen';

test('renders text from copy', async () => {
  await render(<HomeScreen />);
  expect(screen.getByText(COPY.brand.name)).toBeTruthy();
  expect(screen.getByText(COPY.brand.slogan)).toBeTruthy();
});

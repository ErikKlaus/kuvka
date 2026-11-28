import { render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { LoadingScreen } from './LoadingScreen';

describe('LoadingScreen', () => {
  it('renders loading copy and Kuvi thinking pose', async () => {
    await render(<LoadingScreen />);
    expect(screen.getByText(COPY.loading.title)).toBeTruthy();
    expect(screen.getByTestId('mascot-kuvi')).toBeTruthy();
  });
});

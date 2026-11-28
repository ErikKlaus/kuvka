import { render, screen } from '@testing-library/react-native';

import { HeroBlobs } from './HeroBlobs';

describe('HeroBlobs', () => {
  it('renders two pink blob views without image files', async () => {
    await render(<HeroBlobs variant="login" />);
    expect(screen.getByTestId('hero-blob-0', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('hero-blob-1', { includeHiddenElements: true })).toBeTruthy();
  });
});

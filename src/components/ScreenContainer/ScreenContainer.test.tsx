import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { ScreenContainer } from './ScreenContainer';

describe('ScreenContainer', () => {
  it('renders hero variant with blobs', async () => {
    await render(
      <ScreenContainer variant="hero">
        <Text>Halo</Text>
      </ScreenContainer>,
    );
    expect(screen.getByTestId('hero-blobs', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByText('Halo')).toBeTruthy();
  });

  it('renders default variant without blobs', async () => {
    await render(
      <ScreenContainer variant="default">
        <Text>Isi</Text>
      </ScreenContainer>,
    );
    expect(screen.queryByTestId('hero-blobs')).toBeNull();
    expect(screen.getByText('Isi')).toBeTruthy();
  });
});

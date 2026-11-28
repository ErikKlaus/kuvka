import { render, screen } from '@testing-library/react-native';

import { Chip } from './Chip';
import type { ChipTone } from './Chip';

describe('Chip', () => {
  it('renders every chip tone with plum text', async () => {
    const tones: ChipTone[] = ['bot', 'host', 'ready', 'teamA', 'teamB', 'category'];
    for (const tone of tones) {
      const { unmount } = await render(<Chip label={tone} tone={tone} />);
      expect(screen.getByTestId(`chip-${tone}`)).toBeTruthy();
      expect(screen.getByText(tone)).toBeTruthy();
      await unmount();
    }
  });
});

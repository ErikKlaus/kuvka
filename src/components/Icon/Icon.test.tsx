import { render, screen } from '@testing-library/react-native';

import { ICON_NAMES, Icon } from './Icon';

describe('Icon', () => {
  it('renders every icon name', async () => {
    for (const name of ICON_NAMES) {
      const { unmount } = await render(<Icon name={name} />);
      expect(screen.getByTestId(`icon-${name}`, { includeHiddenElements: true })).toBeTruthy();
      await unmount();
    }
  });
});

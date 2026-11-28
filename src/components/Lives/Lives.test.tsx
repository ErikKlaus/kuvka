import { render, screen } from '@testing-library/react-native';

import { Lives } from './Lives';

describe('Lives', () => {
  it('renders filled and empty hearts', async () => {
    await render(<Lives current={2} max={3} />);

    expect(screen.getByTestId('life-filled-0', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('life-filled-1', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('life-empty-2', { includeHiddenElements: true })).toBeTruthy();
  });
});

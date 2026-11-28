import { render, screen } from '@testing-library/react-native';

import { BotAvatar } from './BotAvatar';

describe('BotAvatar', () => {
  it('renders the antenna', async () => {
    await render(<BotAvatar />);
    expect(screen.getByTestId('bot-avatar', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('bot-antenna-stem', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('bot-antenna-tip', { includeHiddenElements: true })).toBeTruthy();
  });
});

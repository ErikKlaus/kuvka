import { render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { SpeechBubble } from './SpeechBubble';

describe('SpeechBubble', () => {
  it('renders text from copy', async () => {
    await render(<SpeechBubble />);
    expect(screen.getByText(COPY.waiting.partnerJoin)).toBeTruthy();
  });
});

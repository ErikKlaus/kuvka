import { render, screen } from '@testing-library/react-native';

import { Text } from './Text';

describe('Text', () => {
  it('caps font scaling at 1.3', async () => {
    await render(
      <Text variant="display" testID="kuvka-text">
        Kuvka
      </Text>,
    );
    const node = screen.getByTestId('kuvka-text');
    expect(node.props.maxFontSizeMultiplier).toBe(1.3);
  });

  it('supports every typography variant', async () => {
    const variants = ['display', 'body', 'caption', 'question', 'option'] as const;
    for (const variant of variants) {
      const { unmount } = await render(
        <Text variant={variant} testID={`variant-${variant}`}>
          Contoh
        </Text>,
      );
      expect(screen.getByTestId(`variant-${variant}`)).toBeTruthy();
      await unmount();
    }
  });
});

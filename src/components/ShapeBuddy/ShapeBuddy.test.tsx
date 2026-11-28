import { render, screen } from '@testing-library/react-native';

import { ModeId, ModeVisuals } from '@constants/design/modeVisuals';
import type { ModeIdValue } from '@constants/design/modeVisuals';
import { ShapeBuddy } from './ShapeBuddy';

const ALL_MODES = Object.values(ModeId) as ModeIdValue[];

describe('ShapeBuddy', () => {
  it('uses at most 8 elements per buddy and maps each mode to its color', async () => {
    for (const mode of ALL_MODES) {
      const { toJSON, unmount } = await render(<ShapeBuddy mode={mode} />);
      const tree = toJSON();
      const children =
        tree && !Array.isArray(tree) && Array.isArray(tree.children) ? tree.children : [];

      expect(
        screen.getByTestId(`shape-buddy-${mode}`, { includeHiddenElements: true }),
      ).toBeTruthy();
      expect(children.length).toBeLessThanOrEqual(8);
      expect(ModeVisuals[mode].color).toMatch(/^#[0-9A-F]{6}$/);
      await unmount();
    }
  });
});

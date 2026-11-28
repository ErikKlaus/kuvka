import { render } from '@testing-library/react-native';
import { View } from 'react-native';

import { BotAvatar } from '@components/BotAvatar/BotAvatar';
import { Icon } from '@components/Icon/Icon';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ShapeBuddy } from '@components/ShapeBuddy/ShapeBuddy';
import { PERFORMANCE_BUDGET } from '@constants/app/performance';

// Hitung jumlah node Svg dalam pohon render secara rekursif. O(n) untuk n node.
function countSvgNodes(node: unknown): number {
  if (!node) return 0;
  if (Array.isArray(node)) {
    return node.reduce((sum, child) => sum + countSvgNodes(child), 0);
  }
  if (typeof node === 'object') {
    const record = node as { type?: string; children?: unknown[] };
    const self = record.type === 'RNSVGSvgView' ? 1 : 0;
    return self + countSvgNodes(record.children);
  }
  return 0;
}

describe('SVG budget per screen', () => {
  it('keeps svg components per screen at 12 or fewer on login and lobby compositions', async () => {
    const loginView = await render(
      <View>
        <Kuvi pose="greeting" />
      </View>,
    );
    expect(countSvgNodes(loginView.toJSON())).toBeLessThanOrEqual(
      PERFORMANCE_BUDGET.maxSvgComponentsPerScreen,
    );

    const lobbyView = await render(
      <View>
        <Icon name="back" />
        <Icon name="copy" />
        <Icon name="share" />
        <ShapeBuddy mode="SPEED_BATTLE" />
        <BotAvatar />
      </View>,
    );
    expect(countSvgNodes(lobbyView.toJSON())).toBeLessThanOrEqual(
      PERFORMANCE_BUDGET.maxSvgComponentsPerScreen,
    );
  });
});

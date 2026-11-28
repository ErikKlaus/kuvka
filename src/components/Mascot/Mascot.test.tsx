import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { MascotPose } from '@constants/design/mascotSpec';
import type { MascotPoseValue } from '@constants/design/mascotSpec';
import { DeviceSettingsProvider } from '@theme/DeviceSettingsProvider';
import { ThemeProvider } from '@theme/ThemeProvider';
import { Kavi } from './Kavi';
import { Kuvi } from './Kuvi';

const ALL_POSES = Object.values(MascotPose) as MascotPoseValue[];

describe('Kuvi and Kavi mascots', () => {
  it('stays within 30 elements for every pose', async () => {
    for (const pose of ALL_POSES) {
      const { toJSON, unmount } = await render(<Kuvi pose={pose} />);
      const root = toJSON();
      const svgNode =
        root && !Array.isArray(root) && Array.isArray(root.children) ? root.children[0] : null;
      const svgChildren =
        svgNode && typeof svgNode === 'object' && Array.isArray(svgNode.children)
          ? svgNode.children
          : [];
      expect(svgChildren.length).toBeLessThanOrEqual(30);
      await unmount();
    }
  });

  it('renders the greeting pose and each other pose', async () => {
    for (const pose of ALL_POSES) {
      const { unmount } = await render(<Kuvi pose={pose} />);
      expect(screen.getByTestId('mascot-kuvi')).toBeTruthy();
      await unmount();
    }
  });

  it('renders Kavi alongside Kuvi', async () => {
    await render(
      <View className="flex-row items-center">
        <Kuvi pose="happy" />
        <Kavi />
      </View>,
    );
    expect(screen.getByTestId('mascot-kuvi')).toBeTruthy();
    expect(screen.getByTestId('mascot-kavi')).toBeTruthy();
  });

  it('stays still in lite mode', async () => {
    await render(
      <DeviceSettingsProvider initialSettings={{ liteMode: 'ON' }}>
        <ThemeProvider detector={async () => true}>
          <Kuvi pose="greeting" />
        </ThemeProvider>
      </DeviceSettingsProvider>,
    );
    expect(screen.getByTestId('mascot-kuvi').props['data-motion']).toBe('still');
  });
});

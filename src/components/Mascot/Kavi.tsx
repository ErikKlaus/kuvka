import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { KaviSpec, MascotColors } from '@constants/design/mascotSpec';

export interface KaviProps {
  readonly size?: number;
  readonly testID?: string;
}

// Maskot Kavi berwarna periwinkle dengan hati kecil di perut, tampil bersama Kuvi pada mode pasangan.
export function Kavi({ size = 160, testID = 'mascot-kavi' }: KaviProps) {
  const height = Math.round((size * 210) / 200);

  return (
    <View
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={KaviSpec.accessibilityLabel}
    >
      <Svg width={size} height={height} viewBox="0 0 200 210" testID={`${testID}-svg`}>
        <Ellipse cx="100" cy="148" rx="54" ry="48" fill={MascotColors.kaviBody} />
        <Ellipse cx="72" cy="194" rx="18" ry="12" fill={MascotColors.kaviHead} />
        <Ellipse cx="128" cy="194" rx="18" ry="12" fill={MascotColors.kaviHead} />
        <Ellipse cx="52" cy="150" rx="14" ry="11" fill={MascotColors.kaviBody} />
        <Ellipse cx="148" cy="150" rx="14" ry="11" fill={MascotColors.kaviBody} />
        <Path
          d="M100 166C100 166 84 155 84 144C84 139 88 135 93 135C96.5 135 99 137 100 139.5C101 137 103.5 135 107 135C112 135 116 139 116 144C116 155 100 166 100 166Z"
          fill={MascotColors.kaviBellyHeart}
        />
        <Path d="M46 84L38 36L80 62Z" fill={MascotColors.kaviBody} />
        <Path d="M154 84L162 36L120 62Z" fill={MascotColors.kaviBody} />
        <Ellipse cx="100" cy="96" rx="58" ry="50" fill={MascotColors.kaviHead} />
        <Circle cx="78" cy="94" r="9" fill={MascotColors.kuviEye} />
        <Circle cx="122" cy="94" r="9" fill={MascotColors.kuviEye} />
        <Circle cx="75" cy="91" r="3" fill={MascotColors.eyeSparkle} />
        <Circle cx="119" cy="91" r="3" fill={MascotColors.eyeSparkle} />
        <Path
          d="M90 108Q100 116 110 108"
          stroke={MascotColors.kuviEye}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
    </View>
  );
}

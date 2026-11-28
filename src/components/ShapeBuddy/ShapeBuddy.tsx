import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

import { ModeVisuals, ShapeBuddyEyes } from '@constants/design/modeVisuals';
import type { ModeIdValue } from '@constants/design/modeVisuals';

export interface ShapeBuddyProps {
  readonly mode: ModeIdValue;
  readonly size?: number;
  readonly testID?: string;
}

// Delapan shape buddy geometris bermata dua titik dengan warna palet tetap per mode (<= 8 elemen).
export function ShapeBuddy({ mode, size = 48, testID }: ShapeBuddyProps) {
  const spec = ModeVisuals[mode];

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      testID={testID ?? `shape-buddy-${mode}`}
      accessibilityElementsHidden
    >
      {spec.shape === 'circle' && <Circle cx="28" cy="28" r="24" fill={spec.color} />}
      {spec.shape === 'roundedSquare' && (
        <Rect x="6" y="6" width="44" height="44" rx="14" fill={spec.color} />
      )}
      {spec.shape === 'capsule' && (
        <Rect x="4" y="12" width="48" height="32" rx="16" fill={spec.color} />
      )}
      {spec.shape === 'fourPetal' && (
        <Path
          d="M28 6C35 6 38 13 36 20C43 18 50 21 50 28C50 35 43 38 36 36C38 43 35 50 28 50C21 50 18 43 20 36C13 38 6 35 6 28C6 21 13 18 20 20C18 13 21 6 28 6Z"
          fill={spec.color}
        />
      )}
      {spec.shape === 'heart' && (
        <Path
          d="M28 49C28 49 7 36 7 21C7 13.5 12.8 8 19.8 8C23.9 8 26.8 10 28 13C29.2 10 32.1 8 36.2 8C43.2 8 49 13.5 49 21C49 36 28 49 28 49Z"
          fill={spec.color}
        />
      )}
      {spec.shape === 'diamond' && <Polygon points="28,4 52,28 28,52 4,28" fill={spec.color} />}
      {spec.shape === 'tiltedSquare' && (
        <Rect
          x="10"
          y="10"
          width="36"
          height="36"
          rx="10"
          fill={spec.color}
          transform="rotate(-10 28 28)"
        />
      )}
      {spec.shape === 'roundedTriangle' && (
        <Path
          d="M28 7L49 45C50.5 47.5 48.7 50 45.8 50H10.2C7.3 50 5.5 47.5 7 45L28 7Z"
          fill={spec.color}
        />
      )}
      <Circle cx="21" cy="27" r="3" fill={ShapeBuddyEyes.pupil} />
      <Circle cx="35" cy="27" r="3" fill={ShapeBuddyEyes.pupil} />
      <Path
        d="M24 34Q28 37 32 34"
        stroke={ShapeBuddyEyes.pupil}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { TOKENS } from '@theme/tokens';

export const ICON_NAMES = [
  'check',
  'cross',
  'heart',
  'heartOutline',
  'plus',
  'back',
  'menu',
  'copy',
  'share',
  'close',
  'undo',
  'trash',
  'lock',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export interface IconProps {
  readonly name: IconName;
  readonly size?: number;
  readonly color?: string;
  readonly testID?: string;
}

const STROKE_WIDTH = 2.4;

// Ikon antarmuka vektor berbasis react-native-svg dengan palet Kuvka.
export function Icon({ name, size = 24, color = TOKENS.palette['plum-900'], testID }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      testID={testID ?? `icon-${name}`}
      accessibilityElementsHidden
    >
      {name === 'check' && (
        <Path
          d="M5 12.5L9.5 17L19 7.5"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === 'cross' && (
        <Path
          d="M7 7L17 17M17 7L7 17"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />
      )}
      {name === 'close' && (
        <Path
          d="M6 6L18 18M18 6L6 18"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />
      )}
      {name === 'heart' && (
        <Path
          d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.5C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 15.2 12 20.5 12 20.5Z"
          fill={color}
        />
      )}
      {name === 'heartOutline' && (
        <Path
          d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.5C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 15.2 12 20.5 12 20.5Z"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinejoin="round"
        />
      )}
      {name === 'plus' && (
        <Path
          d="M12 5V19M5 12H19"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />
      )}
      {name === 'back' && (
        <Path
          d="M15 5L8 12L15 19"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === 'menu' && (
        <Path
          d="M4 7H20M4 12H20M4 17H20"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />
      )}
      {name === 'copy' && (
        <>
          <Rect
            x="9"
            y="9"
            width="11"
            height="11"
            rx="3"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
          />
          <Path
            d="M5 15H4C3 15 2 14 2 13V4C2 3 3 2 4 2H13C14 2 15 3 15 4V5"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
          />
        </>
      )}
      {name === 'share' && (
        <>
          <Circle cx="18" cy="5" r="2.5" stroke={color} strokeWidth={STROKE_WIDTH} />
          <Circle cx="6" cy="12" r="2.5" stroke={color} strokeWidth={STROKE_WIDTH} />
          <Circle cx="18" cy="19" r="2.5" stroke={color} strokeWidth={STROKE_WIDTH} />
          <Path
            d="M8.2 10.8L15.8 6.2M8.2 13.2L15.8 17.8"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
          />
        </>
      )}
      {name === 'undo' && (
        <Path
          d="M7 7L3 11L7 15M4 11H15C18 11 20 13 20 16C20 18 18.5 19.5 16.5 19.5H13"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === 'trash' && (
        <Path
          d="M4 7H20M9 7V5C9 4 10 3 11 3H13C14 3 15 4 15 5V7M6 7L7 19C7 20 8 21 9 21H15C16 21 17 20 17 19L18 7"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {name === 'lock' && (
        <>
          <Rect
            x="5"
            y="11"
            width="14"
            height="10"
            rx="3"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
          />
          <Path
            d="M8 11V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V11"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
          />
        </>
      )}
    </Svg>
  );
}

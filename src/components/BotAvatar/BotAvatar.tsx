import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { BotVisual, ShapeBuddyEyes } from '@constants/design/modeVisuals';

export interface BotAvatarProps {
  readonly size?: number;
  readonly testID?: string;
}

// Avatar Bot kotak membulat periwinkle berantena ujung butter.
export function BotAvatar({ size = 64, testID = 'bot-avatar' }: BotAvatarProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" testID={testID} accessibilityElementsHidden>
      <Path
        testID="bot-antenna-stem"
        d="M32 10V18"
        stroke={ShapeBuddyEyes.pupil}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Circle testID="bot-antenna-tip" cx="32" cy="8" r="4" fill={BotVisual.antennaTipColor} />
      <Rect x="10" y="18" width="44" height="38" rx="14" fill={BotVisual.color} />
      <Circle cx="24" cy="35" r="3.5" fill={ShapeBuddyEyes.pupil} />
      <Circle cx="40" cy="35" r="3.5" fill={ShapeBuddyEyes.pupil} />
      <Path d="M26 44H38" stroke={ShapeBuddyEyes.pupil} strokeWidth="2.5" strokeLinecap="round" />
    </Svg>
  );
}

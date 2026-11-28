import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { MASCOT_BLINK_MIN_INTERVAL_MS } from '@constants/app/performance';
import { MascotColors, MascotPoses } from '@constants/design/mascotSpec';
import type { MascotPoseValue } from '@constants/design/mascotSpec';
import { useDeviceSettings } from '@theme/DeviceSettingsProvider';
import { useTheme } from '@theme/ThemeProvider';

export interface KuviProps {
  readonly pose?: MascotPoseValue;
  readonly size?: number;
  readonly testID?: string;
}

// Maskot kucing Kuvi dalam lima pose dengan maksimal 30 elemen SVG dan gerak tunduk pada Lite Mode.
export function Kuvi({ pose = 'greeting', size = 180, testID = 'mascot-kuvi' }: KuviProps) {
  const { isLiteMode } = useTheme();
  const { settings } = useDeviceSettings();
  const allowMotion = !isLiteMode && settings.mascotMotion === 'ON';
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (!allowMotion || pose === 'sleeping' || pose === 'happy') {
      return;
    }

    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, MASCOT_BLINK_MIN_INTERVAL_MS);

    return () => {
      clearInterval(interval);
    };
  }, [allowMotion, pose]);

  const effectiveBlinking = allowMotion && pose !== 'sleeping' && pose !== 'happy' && isBlinking;

  const height = Math.round((size * 210) / 200);
  const spec = MascotPoses[pose];

  return (
    <View
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={spec.accessibilityLabel}
      data-motion={allowMotion ? 'active' : 'still'}
    >
      <Svg width={size} height={height} viewBox="0 0 200 210" testID={`${testID}-svg`}>
        <Path
          d="M150 158C174 152 184 132 174 116"
          stroke={MascotColors.kuviBody}
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        <Ellipse cx="100" cy="148" rx="54" ry="48" fill={MascotColors.kuviBody} />
        <Ellipse cx="100" cy="154" rx="32" ry="30" fill={MascotColors.kuviBelly} />
        <Ellipse cx="72" cy="194" rx="18" ry="12" fill={MascotColors.kuviHead} />
        <Ellipse cx="128" cy="194" rx="18" ry="12" fill={MascotColors.kuviHead} />
        <Ellipse cx="72" cy="196" rx="8" ry="5" fill={MascotColors.kuviInnerEar} opacity={0.55} />
        <Ellipse cx="128" cy="196" rx="8" ry="5" fill={MascotColors.kuviInnerEar} opacity={0.55} />
        <Path d="M46 84L38 36L80 62Z" fill={MascotColors.kuviBody} />
        <Path d="M154 84L162 36L120 62Z" fill={MascotColors.kuviBody} />
        <Path d="M51 74L46 46L73 62Z" fill={MascotColors.kuviInnerEar} />
        <Path d="M149 74L154 46L127 62Z" fill={MascotColors.kuviInnerEar} />
        <Ellipse cx="100" cy="96" rx="58" ry="50" fill={MascotColors.kuviHead} />
        <Circle cx="138" cy="54" r="9" fill={MascotColors.kuviRibbon} />
        <Circle cx="152" cy="60" r="8" fill={MascotColors.kuviRibbon} />
        <Ellipse cx="64" cy="108" rx="10" ry="6" fill={MascotColors.kuviCheek} opacity={0.55} />
        <Ellipse cx="136" cy="108" rx="10" ry="6" fill={MascotColors.kuviCheek} opacity={0.55} />

        {pose === 'happy' || pose === 'sleeping' || effectiveBlinking ? (
          <>
            <Path
              d={pose === 'happy' ? 'M70 96Q78 86 86 96' : 'M70 94Q78 102 86 94'}
              stroke={MascotColors.kuviEye}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <Path
              d={pose === 'happy' ? 'M114 96Q122 86 130 96' : 'M114 94Q122 102 130 94'}
              stroke={MascotColors.kuviEye}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <Circle cx="78" cy="94" r={pose === 'softShock' ? 7 : 9} fill={MascotColors.kuviEye} />
            <Circle cx="122" cy="94" r={pose === 'softShock' ? 7 : 9} fill={MascotColors.kuviEye} />
            <Circle cx="75" cy="91" r="3" fill={MascotColors.eyeSparkle} />
            <Circle cx="119" cy="91" r="3" fill={MascotColors.eyeSparkle} />
          </>
        )}

        {pose === 'greeting' && (
          <Path
            d="M90 108Q100 118 110 108"
            stroke={MascotColors.kuviEye}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {pose === 'happy' && <Path d="M86 106Q100 124 114 106Z" fill={MascotColors.kuviEye} />}
        {pose === 'thinking' && (
          <Path
            d="M92 110H108"
            stroke={MascotColors.kuviEye}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        {pose === 'softShock' && <Circle cx="100" cy="112" r="5" fill={MascotColors.kuviEye} />}
        {pose === 'sleeping' && <Circle cx="100" cy="110" r="2.5" fill={MascotColors.kuviEye} />}

        <Ellipse
          cx={pose === 'greeting' || pose === 'happy' ? 44 : 52}
          cy={pose === 'greeting' || pose === 'happy' ? 124 : 150}
          rx="14"
          ry="11"
          fill={MascotColors.kuviBody}
        />
        <Ellipse
          cx={pose === 'happy' ? 156 : pose === 'thinking' ? 116 : 148}
          cy={pose === 'happy' ? 124 : pose === 'thinking' ? 128 : 150}
          rx="14"
          ry="11"
          fill={MascotColors.kuviBody}
        />

        {pose === 'softShock' && (
          <Ellipse cx="150" cy="76" rx="5" ry="8" fill={MascotColors.sweatDrop} />
        )}
        {pose === 'thinking' && <Circle cx="158" cy="40" r="6" fill={MascotColors.thought} />}
        {pose === 'sleeping' && <Circle cx="154" cy="46" r="6" fill={MascotColors.sleepMark} />}
      </Svg>
    </View>
  );
}

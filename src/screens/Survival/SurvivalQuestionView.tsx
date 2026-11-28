import { View } from 'react-native';

import { Banner } from '@components/Banner/Banner';
import { Chip } from '@components/Chip/Chip';
import { Lives } from '@components/Lives/Lives';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface SurvivalQuestionViewProps {
  readonly lives: number;
  readonly maxLives: number;
  readonly aliveCount: number;
  readonly isLastOneStanding?: boolean;
}

// Panel status Survival (M2): baris nyawa hati, label Last One Standing, dan spanduk tersisih.
export function SurvivalQuestionView({
  lives,
  maxLives,
  aliveCount,
  isLastOneStanding = false,
}: SurvivalQuestionViewProps) {
  const eliminated = lives <= 0;

  return (
    <View testID="survival-hud" className="w-full gap-3">
      <View className="flex-row items-center justify-between rounded-card border border-pink-200 bg-cream px-4 py-3">
        <Lives current={lives} max={maxLives} />
        <Chip label={`${aliveCount} bertahan`} />
      </View>

      {isLastOneStanding ? (
        <View className="items-center rounded-pill bg-mint px-4 py-2">
          <Text variant="bodyBold">{COPY.modes.survival.lastStanding}</Text>
        </View>
      ) : null}

      {eliminated ? (
        <Banner
          tone="danger"
          message={`${COPY.modes.survival.eliminated} ${COPY.modes.survival.spectating}`}
          testID="survival-eliminated-banner"
        />
      ) : null}
    </View>
  );
}

import { View } from 'react-native';

import { Banner } from '@components/Banner/Banner';
import { Chip } from '@components/Chip/Chip';
import { Text } from '@components/Text/Text';

export interface TagTeamQuestionViewProps {
  readonly isMyTurn: boolean;
  readonly teamAScore: number;
  readonly teamBScore: number;
}

// Panel giliran & skor tim Tag Team (M3/S3): label Giliran kamu / Giliran pasangan dan skor Team A vs B.
export function TagTeamQuestionView({
  isMyTurn,
  teamAScore,
  teamBScore,
}: TagTeamQuestionViewProps) {
  return (
    <View testID="tag-team-hud" className="w-full gap-3">
      <View className="flex-row items-center justify-between rounded-card border border-pink-200 bg-cream px-4 py-3">
        <Text variant="bodyBold">{`Team A: ${teamAScore}`}</Text>
        <Chip label={isMyTurn ? 'Giliran kamu!' : 'Giliran pasangan'} />
        <Text variant="bodyBold">{`Team B: ${teamBScore}`}</Text>
      </View>

      {!isMyTurn ? (
        <Banner
          tone="periwinkle"
          message="Giliran pasangan — opsi dinonaktifkan sementara."
          testID="tag-team-wait-banner"
        />
      ) : null}
    </View>
  );
}

import { View } from 'react-native';

import { Text } from '@components/Text/Text';

export interface TeamScoreboardViewProps {
  readonly teamAScore: number;
  readonly teamBScore: number;
  readonly teamANames: readonly string[];
  readonly teamBNames: readonly string[];
}

// Papan skor Team A vs Team B untuk hasil ronde dan hasil akhir Tag Team / 4 pemain.
export function TeamScoreboardView({
  teamAScore,
  teamBScore,
  teamANames,
  teamBNames,
}: TeamScoreboardViewProps) {
  const verdict =
    teamAScore === teamBScore
      ? 'Seri nih!'
      : teamAScore > teamBScore
        ? 'Team A unggul!'
        : 'Team B unggul!';

  return (
    <View testID="team-scoreboard-view" className="w-full gap-3">
      <Text variant="subtitle" className="text-center">
        {verdict}
      </Text>
      <View className="flex-row gap-3">
        <View className="flex-1 gap-1 rounded-card border border-pink-200 bg-cream p-4">
          <Text variant="caption" tone="secondary">
            Team A
          </Text>
          <Text variant="display">{String(teamAScore)}</Text>
          <Text variant="caption" tone="secondary">
            {teamANames.join(' & ')}
          </Text>
        </View>
        <View className="flex-1 gap-1 rounded-card border border-pink-200 bg-cream p-4">
          <Text variant="caption" tone="secondary">
            Team B
          </Text>
          <Text variant="display">{String(teamBScore)}</Text>
          <Text variant="caption" tone="secondary">
            {teamBNames.join(' & ')}
          </Text>
        </View>
      </View>
    </View>
  );
}

import { ScrollView, View } from 'react-native';

import { Chip } from '@components/Chip/Chip';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { GAME_MODES, GAME_MODE_NAMES } from '@game/gameMode';
import type { GameMode } from '@game/gameMode';
import { MODE_RULES } from '@game/modeRules';

export interface HowToPlayScreenProps {
  readonly initialMode?: GameMode;
  readonly onBack: () => void;
}

// Layar panduan "Cara main" per mode yang dibangkitkan langsung dari MODE_RULES.
export function HowToPlayScreen({ initialMode, onBack }: HowToPlayScreenProps) {
  const orderedModes = initialMode
    ? [initialMode, ...GAME_MODES.filter((m) => m !== initialMode)]
    : [...GAME_MODES];

  return (
    <ScreenContainer variant="default" testID="how-to-play-screen">
      <ScreenHeader title={COPY.howToPlay.title} onBack={onBack} />
      <ScrollView className="flex-1" contentContainerClassName="gap-3 py-4">
        {orderedModes.map((mode) => {
          const rule = MODE_RULES[mode];
          const playersLabel =
            rule.minPlayers === rule.maxPlayers
              ? `${rule.minPlayers} pemain`
              : `${rule.minPlayers}–${rule.maxPlayers} pemain`;
          return (
            <View key={mode} className="gap-2 rounded-card border border-pink-200 bg-cream p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="subtitle">{GAME_MODE_NAMES[mode]}</Text>
                <Chip label={playersLabel} />
              </View>
              <View className="flex-row flex-wrap gap-2">
                <Chip label={rule.botsAllowed ? 'Bisa pakai Bot' : 'Khusus manusia'} />
                <Chip label={rule.hasScore ? 'Pakai skor' : 'Santai tanpa skor'} />
                {rule.usesSpeedBonus ? <Chip label="Bonus kecepatan" /> : null}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </ScreenContainer>
  );
}

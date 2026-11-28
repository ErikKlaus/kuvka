import { View } from 'react-native';

import { Button } from '@components/Button/Button';
import { Confetti } from '@components/Confetti/Confetti';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface FinalStandingRow {
  readonly id: string;
  readonly name: string;
  readonly score: number;
}

export interface FinalResultScreenProps {
  readonly standings: readonly FinalStandingRow[];
  readonly isDraw: boolean;
  readonly winnerName?: string;
  readonly isHost: boolean;
  readonly nextModeLabel?: string | null;
  readonly onNextMode?: () => void;
  readonly onPlayAgain?: () => void;
  readonly onBackHome: () => void;
}

// Layar hasil akhir (05) berlatar hero pink-200 dengan pemenang/Seri nih!, Confetti, lanjut mode berikutnya, dan Main Lagi.
export function FinalResultScreen({
  standings,
  isDraw,
  winnerName = '',
  isHost,
  nextModeLabel = null,
  onNextMode,
  onPlayAgain,
  onBackHome,
}: FinalResultScreenProps) {
  return (
    <ScreenContainer variant="hero" blobVariant="finalResult" testID="final-result-screen">
      <Confetti count={24} />
      <View className="flex-1 items-center justify-between py-8">
        <View className="items-center gap-2 pt-2">
          <Text variant="display" testID="final-headline" className="text-center">
            {isDraw ? COPY.results.draw : COPY.results.playerWins(winnerName)}
          </Text>
          <View className="h-[170px] w-[170px] items-center justify-center rounded-full bg-pink-50">
            <Kuvi pose="happy" size={145} />
          </View>
        </View>

        <View className="w-full rounded-card border border-pink-200 bg-cream p-4 gap-2.5">
          {standings.map((row, idx) => (
            <View key={row.id} className="flex-row items-center justify-between">
              <Text variant="bodyBold">{`${idx + 1}. ${row.name}`}</Text>
              <Text variant="bodyBold">{COPY.results.finalScore(row.score)}</Text>
            </View>
          ))}
        </View>

        <View className="w-full gap-3">
          {isHost && nextModeLabel && onNextMode ? (
            <Button
              label={`Lanjut: ${nextModeLabel}`}
              variant="primary"
              onPress={onNextMode}
              testID="final-next-mode-btn"
            />
          ) : null}
          {isHost && onPlayAgain ? (
            <Button
              label={COPY.results.buttons.playAgain}
              variant={nextModeLabel ? 'secondary' : 'primary'}
              onPress={onPlayAgain}
              testID="final-play-again-btn"
            />
          ) : null}
          <Button
            label={COPY.results.buttons.backHome}
            variant="heroLight"
            onPress={onBackHome}
            testID="final-home-btn"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

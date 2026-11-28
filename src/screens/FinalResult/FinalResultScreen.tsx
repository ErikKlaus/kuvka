import { ScrollView, View } from 'react-native';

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

const MEDAL_BG_CLASSES = ['bg-butter-300', 'bg-periwinkle-300', 'bg-lavender-200', 'bg-pink-100'];

// Layar hasil akhir (05) berlatar hero pink-200 dengan halo Kuvi, papan peringkat double-bezel, dan tombol lanjut mode.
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
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow justify-between gap-6 py-6"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center gap-3 pt-2">
          <View className="rounded-full bg-cream px-3.5 py-1">
            <Text variant="caption" className="font-bold tracking-wider text-pink-500">
              {isDraw ? 'HASIL SERI' : 'PERTANDINGAN SELESAI'}
            </Text>
          </View>
          <Text variant="display" testID="final-headline" className="text-center">
            {isDraw ? COPY.results.draw : COPY.results.playerWins(winnerName)}
          </Text>
          <View className="rounded-full border-2 border-cream bg-pink-100 p-2">
            <View className="h-[156px] w-[156px] items-center justify-center rounded-full bg-cream">
              <Kuvi pose="happy" size={132} />
            </View>
          </View>
        </View>

        <View className="w-full rounded-[28px] border border-pink-300 bg-pink-100/80 p-1.5">
          <View className="gap-2.5 rounded-[22px] bg-cream p-4">
            <View className="flex-row items-center justify-between px-1">
              <Text variant="bodyBold">Klasemen Akhir</Text>
              <Text variant="caption" tone="secondary">
                {`${standings.length} peserta`}
              </Text>
            </View>
            {standings.map((row, idx) => (
              <View
                key={row.id}
                className={`flex-row items-center justify-between rounded-card border px-3.5 py-3 ${
                  idx === 0 && !isDraw
                    ? 'border-butter-300 bg-pink-50'
                    : 'border-pink-100 bg-pink-50/60'
                }`}
              >
                <View className="flex-row items-center gap-2.5">
                  <View
                    className={`h-8 w-8 items-center justify-center rounded-full ${
                      MEDAL_BG_CLASSES[idx] ?? 'bg-pink-100'
                    }`}
                  >
                    <Text variant="caption" className="font-bold text-plum-900">
                      {`#${idx + 1}`}
                    </Text>
                  </View>
                  <Text variant="bodyBold">{row.name}</Text>
                  {idx === 0 && !isDraw ? (
                    <View className="rounded-full bg-butter-300 px-2 py-0.5">
                      <Text variant="caption" className="font-bold text-plum-900">
                        Juara
                      </Text>
                    </View>
                  ) : null}
                </View>
                <View className="rounded-full bg-cream px-3 py-1">
                  <Text variant="bodyBold">{COPY.results.finalScore(row.score)}</Text>
                </View>
              </View>
            ))}
          </View>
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
      </ScrollView>
    </ScreenContainer>
  );
}

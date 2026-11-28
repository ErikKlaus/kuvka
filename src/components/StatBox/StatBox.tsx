import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';

export interface StatBoxProps {
  readonly matches: number;
  readonly wins: number;
  readonly synergyPercent: number;
  readonly testID?: string;
}

// Kotak statistik tiga kolom pada profil: Match, Win, dan Kekompakan.
export function StatBox({ matches, wins, synergyPercent, testID = 'stat-box' }: StatBoxProps) {
  const items = [
    { key: 'match', label: COPY.profile.stats.match, value: String(matches) },
    { key: 'win', label: COPY.profile.stats.win, value: String(wins) },
    { key: 'synergy', label: COPY.profile.stats.synergy, value: `${synergyPercent}%` },
  ];

  return (
    <View
      testID={testID}
      className="w-full flex-row items-center justify-between rounded-card border border-pink-200 bg-cream p-4"
    >
      {items.map((item) => (
        <View key={item.key} testID={`stat-${item.key}`} className="flex-1 items-center">
          <Text variant="display">{item.value}</Text>
          <Text variant="caption" tone="secondary" className="mt-1">
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

export interface InfoCardProps {
  readonly title: string;
  readonly children: ReactNode;
  readonly testID?: string;
}

// Kartu informasi berlatar lavender-200 untuk sorotan profil dan panduan.
export function InfoCard({ title, children, testID = 'info-card' }: InfoCardProps) {
  return (
    <View testID={testID} className="w-full rounded-card bg-lavender-200 p-4">
      <Text variant="bodyBold">{title}</Text>
      <View className="mt-2">{children}</View>
    </View>
  );
}

import { Pressable, View } from 'react-native';

import { Chip } from '@components/Chip/Chip';
import { Icon } from '@components/Icon/Icon';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export type AvatarColorKey = 'pink' | 'periwinkle' | 'butter' | 'mint' | 'lavender' | 'pinkStrong';

export interface PlayerSlotProps {
  readonly displayName?: string | null;
  readonly avatarColor?: AvatarColorKey;
  readonly isHost?: boolean;
  readonly isReady?: boolean;
  readonly isBot?: boolean;
  readonly team?: 'A' | 'B' | null;
  readonly onAddPress?: () => void;
  readonly onRemovePress?: () => void;
  readonly testID?: string;
}

const REMOVE_BTN_STYLE = {
  position: 'absolute' as const,
  top: 8,
  right: 8,
  width: 28,
  height: 28,
  borderRadius: 9999,
};

const AVATAR_BG_CLASSES: Record<AvatarColorKey, string> = {
  pink: 'bg-pink-200',
  pinkStrong: 'bg-pink-300',
  periwinkle: 'bg-periwinkle-300',
  butter: 'bg-butter-300',
  mint: 'bg-mint-300',
  lavender: 'bg-lavender-200',
};

// Ambil maksimal 2 huruf inisial dari nama tampilan pemain. O(1)
export function getInitials(displayName: string): string {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return (parts[0] ?? '?').slice(0, 2).toUpperCase();
  return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`.toUpperCase();
}

// Slot pemain di lobi dengan avatar inisial 64 dp atau slot kosong bergaris putus-putus.
export function PlayerSlot({
  displayName,
  avatarColor = 'pink',
  isHost = false,
  isReady = false,
  isBot = false,
  team = null,
  onAddPress,
  onRemovePress,
  testID = 'player-slot',
}: PlayerSlotProps) {
  if (!displayName) {
    if (!onAddPress) {
      return (
        <View
          testID={`${testID}-empty`}
          accessibilityLabel="Menunggu teman bergabung"
          className="min-h-[124px] flex-1 items-center justify-center rounded-card border-2 border-dashed border-pink-200 bg-pink-100/70 p-3"
        >
          <View className="h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-dashed border-pink-300 bg-pink-50">
            <Icon name="heartOutline" size={26} color={TOKENS.palette['pink-400']} />
          </View>
          <Text variant="caption" tone="secondary" className="mt-2">
            Menunggu teman...
          </Text>
        </View>
      );
    }

    return (
      <Pressable
        testID={`${testID}-empty`}
        onPress={onAddPress}
        accessibilityRole="button"
        accessibilityLabel={COPY.lobby.buttons.addBot}
        className="min-h-[124px] flex-1 items-center justify-center rounded-card border-2 border-dashed border-dashed-border bg-pink-100 p-3"
      >
        <View className="h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-dashed border-dashed-border bg-pink-50">
          <Icon name="plus" size={26} />
        </View>
        <Text variant="caption" tone="secondary" className="mt-2">
          {COPY.lobby.buttons.addBot}
        </Text>
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      className="relative min-h-[124px] flex-1 items-center justify-center rounded-card border border-pink-200 bg-cream p-3"
    >
      {onRemovePress ? (
        <Pressable
          testID={`${testID}-remove`}
          onPress={onRemovePress}
          style={REMOVE_BTN_STYLE}
          accessibilityRole="button"
          accessibilityLabel={isBot ? `Hapus bot ${displayName}` : `Keluarkan ${displayName}`}
          className="items-center justify-center border border-pink-200 bg-pink-100"
        >
          <Icon name="close" size={14} color={TOKENS.palette['plum-600']} />
        </Pressable>
      ) : null}
      <View
        testID={`${testID}-avatar`}
        className={`h-[64px] w-[64px] items-center justify-center rounded-full ${AVATAR_BG_CLASSES[avatarColor]}`}
      >
        <Text variant="title">{getInitials(displayName)}</Text>
      </View>
      <Text variant="bodyBold" numberOfLines={1} className="mt-2">
        {displayName}
      </Text>
      <View className="mt-1.5 flex-row flex-wrap items-center justify-center gap-1.5">
        {isHost && <Chip label={COPY.lobby.host} tone="host" />}
        {isBot && <Chip label={COPY.lobby.bot} tone="bot" />}
        {isReady && <Chip label={COPY.lobby.ready} tone="ready" />}
        {team === 'A' && <Chip label={COPY.lobby.teamA} tone="teamA" />}
        {team === 'B' && <Chip label={COPY.lobby.teamB} tone="teamB" />}
      </View>
    </View>
  );
}

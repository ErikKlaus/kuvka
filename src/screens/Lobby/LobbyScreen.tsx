import { useState } from 'react';
import { ScrollView, Share, View } from 'react-native';

import { Banner, Toast } from '@components/Banner/Banner';
import { Button } from '@components/Button/Button';
import { ConfirmDialog } from '@components/ConfirmDialog/ConfirmDialog';
import { ModeCard } from '@components/ModeCard/ModeCard';
import { PlayerSlot } from '@components/PlayerSlot/PlayerSlot';
import type { AvatarColorKey } from '@components/PlayerSlot/PlayerSlot';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { SpeechBubble } from '@components/SpeechBubble/SpeechBubble';
import { Text } from '@components/Text/Text';
import { ModeVisuals } from '@constants/design/modeVisuals';
import { COPY } from '@copy/copy';
import { GAME_MODES } from '@game/gameMode';
import type { GameMode } from '@game/gameMode';
import { MODE_RULES, canUseBots, isPlayerCountAllowed } from '@game/modeRules';
import { getSelectedModes } from '@game/roomSettings';
import { canStartGame } from '@game/settingsValidator';
import { buildInviteLink } from '@game/validation';
import type { RoomPlayerSnapshot, RoomSnapshot } from '@services/roomService';

export interface LobbyScreenProps {
  readonly room: RoomSnapshot;
  readonly currentUserId: string;
  readonly botRemovedNotice?: boolean;
  readonly copiedNotice?: boolean;
  readonly errorMessage?: string | null;
  readonly isStarting?: boolean;
  readonly onDismissBotNotice?: () => void;
  readonly onDismissError?: () => void;
  readonly onCopyCode?: (code: string) => void;
  readonly onToggleReady?: (nextReady: boolean) => void;
  readonly onToggleMode?: (mode: GameMode) => void;
  readonly onOpenSettings?: () => void;
  readonly onAddBot?: () => void;
  readonly onRemovePlayer?: (player: RoomPlayerSnapshot) => void;
  readonly onStartGame?: () => void;
  readonly onBack?: () => void;
  readonly isLeaveDialogOpen?: boolean;
  readonly onOpenLeaveDialog?: () => void;
  readonly onCloseLeaveDialog?: () => void;
}

const MAX_SLOTS = 4;

// Layar Lobi (03) dengan kode room, 4 slot pemain, tombol Ready, daftar periksa N5, dan aksi host.
export function LobbyScreen({
  room,
  currentUserId,
  botRemovedNotice = false,
  copiedNotice = false,
  errorMessage = null,
  isStarting = false,
  onDismissBotNotice,
  onDismissError,
  onCopyCode,
  onToggleReady,
  onToggleMode,
  onOpenSettings,
  onAddBot,
  onRemovePlayer,
  onStartGame,
  onBack,
  isLeaveDialogOpen,
  onOpenLeaveDialog,
  onCloseLeaveDialog,
}: LobbyScreenProps) {
  const [localLeaveConfirmOpen, setLocalLeaveConfirmOpen] = useState(false);
  const [pendingKickPlayer, setPendingKickPlayer] = useState<RoomPlayerSnapshot | null>(null);
  const leaveDialogVisible = isLeaveDialogOpen ?? localLeaveConfirmOpen;
  const openLeaveDialog = onOpenLeaveDialog ?? (() => setLocalLeaveConfirmOpen(true));
  const closeLeaveDialog = onCloseLeaveDialog ?? (() => setLocalLeaveConfirmOpen(false));
  const isHost = room.hostId === currentUserId;
  const me = room.players.find((p) => p.userId === currentUserId);
  const startCheck = canStartGame({
    settings: room.settings,
    players: room.players.map((p) => ({
      id: p.id,
      isBot: p.isBot,
      isReady: p.isReady,
      team: p.team,
    })),
    availableQuestions: room.availableQuestions,
  });

  const isSeriousPairMode =
    room.settings.questionStyle === 'STUDY_CASE' &&
    MODE_RULES[room.settings.mode].format === 'PAIR';
  const allowsBots = canUseBots(room.settings.mode);
  const selectedModes = getSelectedModes(room.settings);

  const handleShareInvite = async () => {
    const link = buildInviteLink(room.code);
    await Share.share({ message: link });
  };

  const slots = Array.from({ length: MAX_SLOTS }, (_, idx) => room.players[idx] ?? null);

  return (
    <ScreenContainer variant="default" testID="lobby-screen">
      <ScreenHeader title={COPY.lobby.title} onBack={onBack ? openLeaveDialog : undefined} />
      <ScrollView className="flex-1" contentContainerClassName="gap-4 pb-8 pt-2">
        {errorMessage ? (
          <Banner
            message={errorMessage}
            tone="danger"
            onDismiss={onDismissError}
            testID="lobby-error-banner"
          />
        ) : null}

        {botRemovedNotice ? (
          <Banner
            message={COPY.botRemoved.banner}
            tone="periwinkle"
            onDismiss={onDismissBotNotice}
            testID="lobby-bot-removed-banner"
          />
        ) : null}

        {isSeriousPairMode ? (
          <Banner
            message={COPY.studyCase.seriousNote}
            tone="butter"
            testID="lobby-serious-banner"
          />
        ) : null}

        <View className="items-center rounded-card border border-pink-200 bg-cream p-5 gap-3">
          <Text variant="caption" tone="secondary">
            {COPY.lobby.roomCodeLabel}
          </Text>
          <Text variant="display" testID="lobby-room-code" className="text-[40px] leading-[44px]">
            {room.code}
          </Text>
          <View className="w-full flex-row gap-2.5">
            <View className="flex-1">
              <Button
                label={COPY.lobby.buttons.copyCode}
                variant="secondary"
                compact
                onPress={() => onCopyCode?.(room.code)}
                testID="lobby-copy-btn"
              />
            </View>
            <View className="flex-1">
              <Button
                label={COPY.lobby.buttons.invite}
                variant="secondary"
                compact
                onPress={() => void handleShareInvite()}
                testID="lobby-invite-btn"
              />
            </View>
          </View>
        </View>

        {room.players.length < 2 ? <SpeechBubble text={COPY.waiting.partnerJoin} /> : null}

        <View className="flex-row flex-wrap gap-3" testID="lobby-slots-grid">
          {slots.map((player, index) => {
            const canRemove =
              isHost &&
              Boolean(player) &&
              player?.userId !== room.hostId &&
              Boolean(onRemovePlayer);
            return (
              <View key={player?.id ?? `empty-${index}`} className="w-[47%]">
                <PlayerSlot
                  testID={`lobby-slot-${index}`}
                  displayName={player?.displayName ?? null}
                  avatarColor={(player?.avatarColor as AvatarColorKey | undefined) ?? 'pink'}
                  isHost={player?.userId === room.hostId}
                  isReady={Boolean(player?.isReady)}
                  isBot={Boolean(player?.isBot)}
                  team={player?.team ?? null}
                  onAddPress={isHost && allowsBots ? onAddBot : undefined}
                  onRemovePress={
                    canRemove && player
                      ? () => {
                          if (player.isBot) {
                            onRemovePlayer?.(player);
                          } else {
                            setPendingKickPlayer(player);
                          }
                        }
                      : undefined
                  }
                />
              </View>
            );
          })}
        </View>

        {!startCheck.canStart ? (
          <View
            testID="lobby-checklist"
            className="rounded-card border border-pink-200 bg-pink-100 p-4 gap-1.5"
          >
            <Text variant="bodyBold">{COPY.lobbyBlocked.title}</Text>
            {startCheck.reasons.map((reason) => (
              <Text key={reason} variant="caption" tone="secondary">
                {`• ${COPY.errorCodeToCopy[reason as keyof typeof COPY.errorCodeToCopy] ?? reason}`}
              </Text>
            ))}
          </View>
        ) : null}

        <View
          testID="lobby-mode-picker"
          className="rounded-[26px] border border-pink-200 bg-pink-100/70 p-1.5"
        >
          <View className="gap-3 rounded-[20px] bg-cream p-4">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyBold">{COPY.roomSettings.labels.gameMode}</Text>
              <Text variant="caption" tone="secondary">
                {selectedModes.length > 1
                  ? `${selectedModes.length} mode dipilih`
                  : isHost
                    ? 'Ketuk untuk pilih banyak'
                    : ModeVisuals[room.settings.mode].shortLabel}
              </Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-3">
                {GAME_MODES.map((mode) => {
                  const orderIdx = selectedModes.indexOf(mode);
                  const isSelected = orderIdx >= 0;
                  const lockedByCount =
                    room.players.length >= 3 && !isPlayerCountAllowed(mode, room.players.length);
                  return (
                    <ModeCard
                      key={mode}
                      mode={mode}
                      selected={isSelected}
                      orderBadge={isSelected && selectedModes.length > 1 ? orderIdx + 1 : undefined}
                      disabled={!isHost || lockedByCount}
                      onPress={(picked) => onToggleMode?.(picked)}
                    />
                  );
                })}
              </View>
            </ScrollView>
            {selectedModes.length > 1 ? (
              <View
                testID="lobby-playlist-banner"
                className="rounded-card border border-pink-200 bg-pink-100 px-3 py-2 gap-0.5"
              >
                <Text variant="caption" className="font-bold text-plum-900">
                  {`Urutan Main (${selectedModes.length} mode)`}
                </Text>
                <Text variant="caption" tone="secondary">
                  {selectedModes
                    .map((m, i) => `${i + 1}. ${ModeVisuals[m].shortLabel}`)
                    .join(' → ')}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View className="gap-3 pt-2">
          {isHost ? (
            <>
              <Button
                label={COPY.lobby.buttons.openSettings}
                variant="secondary"
                onPress={() => onOpenSettings?.()}
                testID="lobby-settings-btn"
              />
              <Button
                label={COPY.lobby.buttons.start}
                variant="primary"
                disabled={!startCheck.canStart || isStarting}
                loading={isStarting}
                onPress={() => onStartGame?.()}
                testID="lobby-start-btn"
              />
            </>
          ) : (
            <Button
              label={me?.isReady ? COPY.lobby.buttons.cancelReady : COPY.lobby.buttons.toggleReady}
              variant="primary"
              onPress={() => onToggleReady?.(!me?.isReady)}
              testID="lobby-ready-btn"
            />
          )}
        </View>
      </ScrollView>

      <View className="absolute bottom-6 left-0 right-0 items-center">
        <Toast
          message="Kode room sudah tersalin!"
          visible={copiedNotice}
          testID="lobby-copy-toast"
        />
      </View>

      <ConfirmDialog
        visible={leaveDialogVisible}
        title="Keluar dari room ini?"
        body={
          isHost
            ? 'Kamu host room ini. Kalau keluar sekarang, peran host bakal pindah ke pemain berikutnya.'
            : 'Kalau keluar sekarang, kamu bakal ninggalin lobi ini. Yakin mau keluar?'
        }
        safeLabel="Tetap di Room"
        destructiveLabel="Keluar Room"
        onSafe={closeLeaveDialog}
        onDestructive={() => {
          closeLeaveDialog();
          onBack?.();
        }}
        testID="lobby-leave-dialog"
      />
      <ConfirmDialog
        visible={pendingKickPlayer !== null}
        title={`Keluarkan ${pendingKickPlayer?.displayName ?? 'pemain'}?`}
        body="Pemain ini bakal keluar dari room, tapi masih bisa gabung lagi pakai kode room."
        safeLabel="Batal"
        destructiveLabel="Keluarkan"
        onSafe={() => setPendingKickPlayer(null)}
        onDestructive={() => {
          if (pendingKickPlayer) {
            onRemovePlayer?.(pendingKickPlayer);
          }
          setPendingKickPlayer(null);
        }}
        testID="lobby-kick-dialog"
      />
    </ScreenContainer>
  );
}

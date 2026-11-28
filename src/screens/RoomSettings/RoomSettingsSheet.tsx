import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Banner } from '@components/Banner/Banner';
import { BottomSheet } from '@components/BottomSheet/BottomSheet';
import { Button } from '@components/Button/Button';
import { ModeCard } from '@components/ModeCard/ModeCard';
import { SegmentedControl } from '@components/SegmentedControl/SegmentedControl';
import { Switch } from '@components/Switch/Switch';
import { Text } from '@components/Text/Text';
import { ModeVisuals } from '@constants/design/modeVisuals';
import { COPY } from '@copy/copy';
import { GAME_MODES } from '@game/gameMode';
import type { GameMode } from '@game/gameMode';
import { canUseBots, isPlayerCountAllowed } from '@game/modeRules';
import {
  ANSWER_TIME_OPTIONS,
  DIFFICULTY_SETTINGS,
  LIVES_OPTIONS,
  ROUND_OPTIONS,
  getSelectedModes,
  isSettingApplicable,
  toggleModeInPlaylist,
} from '@game/roomSettings';
import type { RoomSettings } from '@game/roomSettings';
import { normalizeSettings, validateSettings } from '@game/settingsValidator';

export interface RoomSettingsSheetProps {
  readonly visible: boolean;
  readonly initialSettings: RoomSettings;
  readonly playerCount: number;
  readonly hasBots?: boolean;
  readonly isHost: boolean;
  readonly onSave: (settings: RoomSettings) => void;
  readonly onClose: () => void;
}

// Lembar bawah Room Settings (04 dan N6) yang menyembunyikan pengaturan tak berlaku dan mengunci mode tak cocok.
export function RoomSettingsSheet({
  visible,
  initialSettings,
  playerCount,
  hasBots = false,
  isHost,
  onSave,
  onClose,
}: RoomSettingsSheetProps) {
  const [draft, setDraft] = useState<RoomSettings>(initialSettings);
  const selectedModes = getSelectedModes(draft);
  const willRemoveBots = hasBots && !canUseBots(draft.mode);

  const handleModeToggle = (mode: GameMode) => {
    if (!isHost || !isPlayerCountAllowed(mode, playerCount)) return;
    setDraft((prev) => normalizeSettings(toggleModeInPlaylist(prev, mode)));
  };

  const validation = validateSettings(draft);
  const modeFitsPlayers = isPlayerCountAllowed(draft.mode, playerCount);
  const canSave = isHost && validation.ok && modeFitsPlayers;

  return (
    <BottomSheet
      visible={visible}
      title={COPY.roomSettings.title}
      onClose={onClose}
      testID="room-settings-sheet"
    >
      <ScrollView className="max-h-[480px]" contentContainerClassName="gap-4 pb-4">
        {!isHost ? (
          <Text variant="caption" tone="secondary" testID="settings-readonly-hint">
            {COPY.roomSettings.readOnlyHint}
          </Text>
        ) : null}

        <View className="gap-2">
          <View className="flex-row items-center justify-between">
            <Text variant="bodyBold">{COPY.roomSettings.labels.gameMode}</Text>
            <Text variant="caption" tone="secondary">
              {selectedModes.length > 1
                ? `${selectedModes.length} mode dipilih`
                : 'Bisa pilih lebih dari 1'}
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3">
              {GAME_MODES.map((mode) => {
                const locked = !isPlayerCountAllowed(mode, playerCount);
                const orderIdx = selectedModes.indexOf(mode);
                const isSelected = orderIdx >= 0;
                return (
                  <ModeCard
                    key={mode}
                    mode={mode}
                    selected={isSelected}
                    orderBadge={isSelected && selectedModes.length > 1 ? orderIdx + 1 : undefined}
                    disabled={!isHost || locked}
                    onPress={handleModeToggle}
                  />
                );
              })}
            </View>
          </ScrollView>
          {selectedModes.length > 1 ? (
            <View
              testID="settings-playlist-summary"
              className="rounded-card border border-pink-200 bg-pink-100 px-3 py-2 gap-1"
            >
              <Text variant="caption" className="font-bold text-plum-900">
                {`Urutan Main: ${selectedModes
                  .map((m, i) => `${i + 1}. ${ModeVisuals[m].shortLabel}`)
                  .join(' → ')}`}
              </Text>
              <Text variant="caption" tone="secondary">
                Mode berikutnya otomatis memakai pengaturan bawaan masing-masing.
              </Text>
            </View>
          ) : null}
        </View>

        <View className="gap-2">
          <Text variant="bodyBold">{COPY.roomSettings.labels.rounds}</Text>
          <SegmentedControl
            testID="settings-rounds"
            value={draft.rounds}
            onChange={(rounds) => {
              if (isHost) setDraft((prev) => ({ ...prev, rounds }));
            }}
            options={ROUND_OPTIONS[draft.mode].map((r) => ({
              value: r,
              label: String(r),
              disabled: !isHost,
            }))}
          />
        </View>

        {isSettingApplicable(draft.mode, 'answerTime') ? (
          <View className="gap-2" testID="settings-answer-time">
            <Text variant="bodyBold">{COPY.roomSettings.labels.answerTime}</Text>
            <SegmentedControl
              value={draft.answerTime}
              onChange={(answerTime) => {
                if (isHost) setDraft((prev) => ({ ...prev, answerTime }));
              }}
              options={ANSWER_TIME_OPTIONS.map((s) => ({
                value: s,
                label: COPY.roomSettings.seconds(s),
                disabled: !isHost,
              }))}
            />
          </View>
        ) : null}

        {isSettingApplicable(draft.mode, 'difficulty') ? (
          <View className="gap-2" testID="settings-difficulty">
            <Text variant="bodyBold">{COPY.roomSettings.labels.difficulty}</Text>
            <SegmentedControl
              value={draft.difficulty}
              onChange={(difficulty) => {
                if (isHost) setDraft((prev) => ({ ...prev, difficulty }));
              }}
              options={DIFFICULTY_SETTINGS.map((d) => ({
                value: d,
                label: d,
                disabled: !isHost,
              }))}
            />
          </View>
        ) : null}

        {isSettingApplicable(draft.mode, 'lives') ? (
          <View className="gap-2" testID="settings-lives">
            <Text variant="bodyBold">{COPY.roomSettings.labels.lives}</Text>
            <SegmentedControl
              value={draft.lives}
              onChange={(lives) => {
                if (isHost) setDraft((prev) => ({ ...prev, lives }));
              }}
              options={LIVES_OPTIONS.map((l) => ({
                value: l,
                label: String(l),
                disabled: !isHost,
              }))}
            />
          </View>
        ) : null}

        <View className="flex-row items-center justify-between py-1">
          <View className="flex-1 pr-3">
            <Text variant="bodyBold">{COPY.roomSettings.labels.lockRoom}</Text>
            <Text variant="caption" tone="secondary">
              {COPY.roomSettings.lockRoomHint}
            </Text>
          </View>
          <Switch
            value={draft.lockRoom}
            disabled={!isHost}
            onValueChange={(lockRoom) => {
              if (isHost) setDraft((prev) => ({ ...prev, lockRoom }));
            }}
            accessibilityLabel={COPY.roomSettings.labels.lockRoom}
            testID="settings-lock-switch"
          />
        </View>

        {willRemoveBots ? (
          <Banner
            message="Mode ini khusus pemain manusia. Bot di lobi bakal otomatis dikeluarkan saat disimpan."
            tone="butter"
            testID="settings-bot-warning"
          />
        ) : null}

        {isHost ? (
          <Button
            label={COPY.roomSettings.buttons.save}
            disabled={!canSave}
            onPress={() => onSave(draft)}
            testID="settings-save-btn"
          />
        ) : null}
      </ScrollView>
    </BottomSheet>
  );
}

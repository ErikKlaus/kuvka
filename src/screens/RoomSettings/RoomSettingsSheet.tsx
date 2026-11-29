import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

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
import { MODE_RULES, canUseBots, isPlayerCountAllowed } from '@game/modeRules';
import type { CategorySlug } from '@game/modeRules';
import { isUntimedMode } from '@game/partnerRules';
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

const CATEGORY_LABELS: Readonly<Record<CategorySlug, string>> = {
  'general-knowledge': COPY.roomSettings.categories.generalKnowledge,
  'guess-the-country': COPY.roomSettings.categories.guessTheCountry,
  relationship: COPY.roomSettings.categories.relationship,
  'partners-family': COPY.roomSettings.categories.partnersFamily,
  'daily-vibes': COPY.roomSettings.categories.dailyVibes,
  'date-travel': COPY.roomSettings.categories.dateAndTravel,
  animals: COPY.roomSettings.categories.animals,
  plants: COPY.roomSettings.categories.plants,
  objects: COPY.roomSettings.categories.objects,
};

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
  const modeCategories = MODE_RULES[draft.mode].categories;

  const handleModeToggle = (mode: GameMode) => {
    if (!isHost || !isPlayerCountAllowed(mode, playerCount)) return;
    setDraft((prev) => {
      const toggled = toggleModeInPlaylist(prev, mode);
      const next = toggled.mode !== prev.mode ? { ...toggled, category: null } : toggled;
      return normalizeSettings(next);
    });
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

        {modeCategories.length > 0 ? (
          <View className="gap-2" testID="settings-category">
            <Text variant="bodyBold">{COPY.roomSettings.labels.category}</Text>
            <View accessibilityRole="radiogroup" className="flex-row flex-wrap gap-2">
              {([null, ...modeCategories] as const).map((cat) => {
                const isSelected = draft.category === cat;
                const key = cat ?? 'mixed';
                const label =
                  cat === null ? COPY.roomSettings.categories.mixed : CATEGORY_LABELS[cat];
                return (
                  <Pressable
                    key={key}
                    testID={`settings-category-option-${key}`}
                    disabled={!isHost}
                    onPress={() => {
                      if (isHost) setDraft((prev) => ({ ...prev, category: cat }));
                    }}
                    accessibilityRole="radio"
                    accessibilityLabel={label}
                    accessibilityState={{ checked: isSelected, disabled: !isHost }}
                    className={`rounded-full px-3.5 py-2 ${
                      isSelected
                        ? 'border border-pink-500 bg-pink-200'
                        : 'border border-pink-200 bg-cream'
                    } ${!isHost ? 'opacity-40' : ''}`.trim()}
                  >
                    <Text
                      variant="chip"
                      tone={isSelected ? 'primary' : 'secondary'}
                      className={isSelected ? 'text-plum-900' : undefined}
                    >
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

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

        {isUntimedMode(draft.mode) ? (
          <View
            testID="settings-untimed-notice"
            className="rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3"
          >
            <Text variant="caption" className="text-plum-900">
              Mode santai tanpa timer — jawab &amp; tebak tanpa buru-buru
            </Text>
          </View>
        ) : isSettingApplicable(draft.mode, 'answerTime') ? (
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

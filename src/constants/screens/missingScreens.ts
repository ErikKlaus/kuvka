import type { GameMode } from './screenCatalog';
import type { Release } from './requirements';
import type { ScreenCode } from './screenGroups';

// Bentuk layar yang dibutuhkan tetapi belum ada di kanvas.
export type MissingScreen = {
  readonly id: `X${number}`;
  readonly title: string;
  readonly mode: GameMode | null;
  readonly release: Release;
  readonly nearestScreen: ScreenCode;
  readonly note: string;
};

const NEEDS_DESIGN = 'Perlu desain';

// Layar yang belum ada di kanvas menurut PRD bagian 11 paragraf terakhir.
export const MISSING_SCREENS: readonly MissingScreen[] = [
  {
    id: 'X1',
    title: 'Heart to Heart step 1 (Quick)',
    mode: 'HEART_TO_HEART',
    release: 'R3',
    nearestScreen: 'S5',
    note: `${NEEDS_DESIGN}; propose layout from S5 with short text`,
  },
  {
    id: 'X2',
    title: 'This or That round result',
    mode: 'THIS_OR_THAT',
    release: 'R3',
    nearestScreen: 'M5B',
    note: `${NEEDS_DESIGN}; propose layout from M5B with match status`,
  },
  {
    id: 'X3',
    title: 'Know Your Partner round result',
    mode: 'KNOW_YOUR_PARTNER',
    release: 'R3',
    nearestScreen: 'M5B',
    note: `${NEEDS_DESIGN}; propose layout from M5B with match status`,
  },
  {
    id: 'X4',
    title: 'Survival round result',
    mode: 'SURVIVAL',
    release: 'R2',
    nearestScreen: 'W5',
    note: `${NEEDS_DESIGN}; propose layout from W5 with lives and eliminations`,
  },
  {
    id: 'X5',
    title: 'Tag Team round result',
    mode: 'TAG_TEAM',
    release: 'R2',
    nearestScreen: 'W5',
    note: `${NEEDS_DESIGN}; propose layout from W5 with team totals`,
  },
  {
    id: 'X6',
    title: 'Couple mode final result with compatibility percentage',
    mode: null,
    release: 'R3',
    nearestScreen: '05',
    note: `${NEEDS_DESIGN}; propose layout from 05 with Kekompakan percentage`,
  },
  {
    id: 'X7',
    title: 'Arcade Rush round result',
    mode: 'ARCADE_RUSH',
    release: 'R4',
    nearestScreen: 'W5',
    note: `${NEEDS_DESIGN}; propose layout from W5 with score and combo`,
  },
];

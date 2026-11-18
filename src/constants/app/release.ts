// Bentuk satu rilis dari PRD bagian 6.
export interface ReleasePlan {
  id: string;
  name: string;
  scope: readonly string[];
  passCriterion: string;
}

// Enam rilis berurutan R1 sampai R6.
export const RELEASES: readonly ReleasePlan[] = [
  {
    id: 'R1',
    name: 'Core',
    scope: [
      'Login',
      'Onboarding',
      'Privacy consent',
      'Home',
      'Room',
      'Lobby',
      'Room Settings',
      'Speed Battle',
      'Round result',
      'Final result',
      'Connection and room negative cases',
    ],
    passCriterion: 'G1 met for Speed Battle with 2 players',
  },
  {
    id: 'R2',
    name: 'Full quiz',
    scope: ['Bots', 'Survival', 'Tag Team', 'Question Style', 'Study Case questions'],
    passCriterion: 'All keyed-answer modes pass their acceptance criteria',
  },
  {
    id: 'R3',
    name: 'Couples',
    scope: ['Know Your Partner', 'Heart to Heart', 'This or That'],
    passCriterion: 'Answer privacy between couples proven in a 4-player room',
  },
  {
    id: 'R4',
    name: 'Creative',
    scope: ['Doodle Date', 'Gallery', 'Arcade Rush'],
    passCriterion: 'Drawings are saved and arcade scores are recorded',
  },
  {
    id: 'R5',
    name: 'Account',
    scope: ['Profile', 'Edit profile', 'App settings', 'Play history', 'Delete account'],
    passCriterion: 'All P screens and W6 to W9 work',
  },
  {
    id: 'R6',
    name: 'Polish',
    scope: ['Lite Mode', 'Accessibility', 'All negative cases', 'APK build to kuvka-prod'],
    passCriterion: 'Performance budget met on the reference device',
  },
];

// Bentuk satu target metrik keberhasilan.
export interface SuccessMetricTarget {
  id: string;
  proposedTarget: number;
  unit: string;
  isProposal: boolean;
}

// Target metrik PRD bagian 5, seluruhnya usulan sampai pemilik produk menetapkan.
export const SUCCESS_METRIC_TARGETS: readonly SuccessMetricTarget[] = [
  { id: 'MATCH_COMPLETION_RATE', proposedTarget: 80, unit: 'percent', isProposal: true },
  { id: 'TIME_TO_FIRST_ROUND', proposedTarget: 90, unit: 'seconds', isProposal: true },
  { id: 'REMATCH_RATE', proposedTarget: 50, unit: 'percent', isProposal: true },
  { id: 'CRASH_FREE_TEST_MATCHES', proposedTarget: 20, unit: 'matches', isProposal: true },
];

// Bentuk satu tugas pemilik produk.
export interface OwnerDependency {
  id: string;
  title: string;
  neededBy: readonly string[];
}

// Sepuluh tugas pemilik produk DEP-01 sampai DEP-10.
export const OWNER_DEPENDENCIES: readonly OwnerDependency[] = [
  {
    id: 'DEP-01',
    title: 'Create Supabase projects kuvka-dev and kuvka-prod and connect the MCP',
    neededBy: ['ALL'],
  },
  {
    id: 'DEP-02',
    title: 'Enable Google login: client ID in Google Cloud and provider in Supabase',
    neededBy: ['R1'],
  },
  {
    id: 'DEP-03',
    title: 'Create the R2 bucket kuvka-assets and set EXPO_PUBLIC_ASSET_BASE_URL',
    neededBy: ['R1'],
  },
  {
    id: 'DEP-04',
    title: 'Provide Plus Jakarta Sans and Lilita One font files in assets/fonts/',
    neededBy: ['R1'],
  },
  { id: 'DEP-05', title: 'Provide the app icon and splash screen', neededBy: ['R1'] },
  {
    id: 'DEP-06',
    title: 'Download and upload flag, question, and illustration images per ASSETS.md',
    neededBy: ['R2'],
  },
  {
    id: 'DEP-07',
    title: 'Write the Privacy Policy and Terms of Play linked from W2',
    neededBy: ['R1'],
  },
  {
    id: 'DEP-08',
    title: 'Place style reference screenshots in docs/design-reference/',
    neededBy: ['R1'],
  },
  {
    id: 'DEP-09',
    title: 'Check smoothness, APK size, and startup time on the reference phone',
    neededBy: ['R6'],
  },
  {
    id: 'DEP-10',
    title: 'Review and edit the initial question bank, especially partner Study Case',
    neededBy: ['R2', 'R3'],
  },
];

// Bentuk satu keputusan terbuka.
export interface OpenQuestion {
  id: string;
  summary: string;
  defaultIfUnanswered: string;
}

// Sepuluh keputusan terbuka OQ-01 sampai OQ-10 beserta asumsi bawaannya.
export const OPEN_QUESTIONS: readonly OpenQuestion[] = [
  {
    id: 'OQ-01',
    summary: 'Add rules for screens W1, W2, W3, W6, W7, W8, W9 to CLAUDE.md?',
    defaultIfUnanswered: 'Build from PRD and canvas only',
  },
  {
    id: 'OQ-02',
    summary: 'Remove the PWA "Install Kuvka" card on screen P3?',
    defaultIfUnanswered: 'Do not build the card',
  },
  {
    id: 'OQ-03',
    summary: 'Is storing Doodle Date drawings as stroke data instead of R2 files acceptable?',
    defaultIfUnanswered: 'Current design is used',
  },
  {
    id: 'OQ-04',
    summary: 'Does Heart to Heart need a third step (guess the partner guess)?',
    defaultIfUnanswered: 'Two steps are used',
  },
  {
    id: 'OQ-05',
    summary: 'Keep avatar color, haptics setting, and account deletion?',
    defaultIfUnanswered: 'All three are built',
  },
  {
    id: 'OQ-06',
    summary: 'What are the final targets for the section 5 metrics?',
    defaultIfUnanswered: 'Proposed targets are used',
  },
  {
    id: 'OQ-07',
    summary: 'Is the iOS build in scope (needs a paid Apple developer membership)?',
    defaultIfUnanswered: 'Android only',
  },
  {
    id: 'OQ-08',
    summary: 'Who tunes reading time, Study Case chance, bot levels, and arcade values, and when?',
    defaultIfUnanswered: 'Initial numbers are used',
  },
  {
    id: 'OQ-09',
    summary: 'Are the screens missing from the canvas designed first or proposed while building?',
    defaultIfUnanswered: 'Propose and wait for approval',
  },
  {
    id: 'OQ-10',
    summary: 'Is the Indonesian-language PRD a second exception to the English-only file rule?',
    defaultIfUnanswered: 'PRD stays Indonesian',
  },
];

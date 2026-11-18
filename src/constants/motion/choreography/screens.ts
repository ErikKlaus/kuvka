import type { EntrancePreset } from './types';

// Jeda antarelemen bawaan pada koreografi masuk layar.
export const SCREEN_STAGGER_MS = 60;

// Durasi masuk bawaan satu elemen layar.
export const SCREEN_ELEMENT_MS = 260;

// Jarak geser awal untuk preset fadeUp dan slideIn.
export const SCREEN_ENTER_OFFSET_PX = { fadeUp: 14, slideIn: 28 } as const;

// Skala awal untuk preset pop.
export const SCREEN_POP_SCALE_FROM = 0.92;

// Satu elemen bernama dengan jeda dan preset masuk.
export interface ScreenElement {
  readonly id: string;
  readonly preset: EntrancePreset;
  readonly delayMs: number;
  readonly durationMs: number;
}

// Koreografi masuk satu layar. Layar soal tidak memuat maskot dan dekorasi.
export interface ScreenChoreography {
  readonly hero: boolean;
  readonly mascot: boolean;
  readonly elements: readonly ScreenElement[];
}

// Pasangan id dan preset untuk membangun urutan elemen.
type Item = readonly [id: string, preset: EntrancePreset];

// Susun elemen berurutan dengan jeda bertahap dari daftar pasangan id dan preset.
function seq(items: readonly Item[], startMs = 0): readonly ScreenElement[] {
  return items.map(([id, preset], i) => ({
    id,
    preset,
    delayMs: startMs + i * SCREEN_STAGGER_MS,
    durationMs: SCREEN_ELEMENT_MS,
  }));
}

// Buat entri layar biasa: tanpa hero dan tanpa maskot.
function plain(items: readonly Item[]): ScreenChoreography {
  return { hero: false, mascot: false, elements: seq(items) };
}

// Buat entri layar status bermaskot di latar pink-50.
function withMascot(items: readonly Item[]): ScreenChoreography {
  return { hero: false, mascot: true, elements: seq([['mascot', 'pop'], ...items]) };
}

// Buat entri layar hero: blob, maskot, lalu isi.
function hero(items: readonly Item[]): ScreenChoreography {
  return {
    hero: true,
    mascot: true,
    elements: seq([['heroBlobs', 'none'], ['mascot', 'pop'], ...items]),
  };
}

// Pola layar soal: bilah waktu, teks soal, opsi. Tanpa maskot dan dekorasi.
const QUESTION: readonly Item[] = [
  ['header', 'fadeUp'],
  ['timeBar', 'fadeUp'],
  ['questionText', 'fadeUp'],
  ['answerCards', 'fadeUp'],
  ['lockedInRow', 'fadeUp'],
];

// Pola layar soal panjang: teks soal masuk lebih dulu agar dapat dibaca.
const QUESTION_LONG: readonly Item[] = [
  ['header', 'fadeUp'],
  ['timeBar', 'fadeUp'],
  ['scenarioCard', 'fadeUp'],
  ['questionText', 'fadeUp'],
  ['answerCards', 'fadeUp'],
];

// Pola layar hasil ronde: judul, kartu jawaban, skor, klasemen.
const ROUND_RESULT: readonly Item[] = [
  ['header', 'fadeUp'],
  ['resultBanner', 'pop'],
  ['answerCards', 'fadeUp'],
  ['scoreDelta', 'pop'],
  ['standings', 'fadeUp'],
];

// Pola layar pengaturan: kepala, lalu baris berurutan.
const SETTINGS_LIST: readonly Item[] = [
  ['header', 'fadeUp'],
  ['profileCard', 'fadeUp'],
  ['rows', 'fadeUp'],
  ['footerAction', 'fadeUp'],
];

// Pola layar galat atau kosong: maskot lalu pesan dan tombol.
const STATUS_MESSAGE: readonly Item[] = [
  ['title', 'fadeUp'],
  ['message', 'fadeUp'],
  ['primaryAction', 'fadeUp'],
  ['secondaryAction', 'fadeUp'],
];

// Seluruh 51 layar kanvas. M5_2 dan M7_2 adalah layar kedua dari M5 dan M7.
export const SCREEN_CHOREOGRAPHY = {
  A1: plain([
    ['logoBlock', 'fadeUp'],
    ['paletteSwatches', 'pop'],
    ['typeSamples', 'fadeUp'],
    ['buttonSamples', 'fadeUp'],
  ]),
  A2: plain([
    ['mascotSheet', 'pop'],
    ['kaviPair', 'pop'],
    ['buddyGrid', 'pop'],
    ['usageNotes', 'fadeUp'],
  ]),
  '01': hero([
    ['logoTitle', 'pop'],
    ['tagline', 'fadeUp'],
    ['googleButton', 'fadeUp'],
  ]),
  '02': plain([
    ['header', 'fadeUp'],
    ['createRoomButton', 'pop'],
    ['codeInput', 'fadeUp'],
    ['galleryLink', 'fadeUp'],
    ['historyList', 'fadeUp'],
  ]),
  '03': plain([
    ['header', 'fadeUp'],
    ['roomCode', 'pop'],
    ['playerSlots', 'pop'],
    ['teamPicker', 'fadeUp'],
    ['settingsSummary', 'fadeUp'],
    ['startButton', 'fadeUp'],
  ]),
  '04': plain([
    ['sheet', 'slideIn'],
    ['modeCards', 'fadeUp'],
    ['categoryChips', 'fadeUp'],
    ['segmentedRows', 'fadeUp'],
    ['saveButton', 'fadeUp'],
  ]),
  '05': hero([
    ['winnerTitle', 'pop'],
    ['championCard', 'pop'],
    ['runnerUpCard', 'fadeUp'],
    ['statsRow', 'fadeUp'],
    ['actionButtons', 'fadeUp'],
  ]),
  '06': plain([
    ['header', 'fadeUp'],
    ['galleryGrid', 'fadeUp'],
    ['reactionChips', 'fadeUp'],
  ]),
  M1: plain(QUESTION),
  M2: plain([['header', 'fadeUp'], ['livesRow', 'pop'], ...QUESTION.slice(1)]),
  M3: plain([['header', 'fadeUp'], ['turnLabel', 'pop'], ...QUESTION.slice(1)]),
  M4: plain([['header', 'fadeUp'], ['roleChip', 'pop'], ...QUESTION.slice(1)]),
  M5: plain([
    ['header', 'fadeUp'],
    ['matchBanner', 'pop'],
    ['compareCards', 'slideIn'],
    ['syncMeter', 'fadeUp'],
    ['nextHint', 'fadeUp'],
  ]),
  M5_2: plain([
    ['header', 'fadeUp'],
    ['stepIndicator', 'fadeUp'],
    ['timeBar', 'fadeUp'],
    ['questionText', 'fadeUp'],
    ['answerCards', 'fadeUp'],
  ]),
  M6: plain([
    ['header', 'fadeUp'],
    ['timeBar', 'fadeUp'],
    ['cardTop', 'slideIn'],
    ['orChip', 'pop'],
    ['cardBottom', 'slideIn'],
  ]),
  M7: plain([
    ['header', 'fadeUp'],
    ['themeChip', 'pop'],
    ['drawingLeft', 'slideIn'],
    ['drawingRight', 'slideIn'],
    ['reactionRow', 'fadeUp'],
  ]),
  M7_2: plain([
    ['header', 'fadeUp'],
    ['themeChip', 'pop'],
    ['canvasFrame', 'pop'],
    ['toolbar', 'fadeUp'],
    ['doneButton', 'fadeUp'],
  ]),
  M8: plain([
    ['hud', 'fadeUp'],
    ['opponentBoard', 'fadeUp'],
    ['gameCanvas', 'none'],
    ['hintText', 'fadeUp'],
  ]),
  N1: withMascot([
    ['loadingBar', 'fadeUp'],
    ['title', 'fadeUp'],
    ['message', 'fadeUp'],
  ]),
  N2: withMascot(STATUS_MESSAGE),
  N3: withMascot([...STATUS_MESSAGE.slice(0, 3)]),
  N4: withMascot([
    ['title', 'fadeUp'],
    ['retryCountdown', 'fadeUp'],
    ['message', 'fadeUp'],
  ]),
  N5: plain([
    ['header', 'fadeUp'],
    ['playerSlots', 'pop'],
    ['warningCard', 'pop'],
    ['startButtonDisabled', 'fadeUp'],
  ]),
  N6: plain([
    ['sheet', 'none'],
    ['invalidChoice', 'pop'],
    ['inlineError', 'fadeUp'],
    ['saveButtonDisabled', 'fadeUp'],
  ]),
  N7: plain([
    ['header', 'fadeUp'],
    ['timeUpBanner', 'slideIn'],
    ['correctAnswerCard', 'fadeUp'],
    ['standings', 'fadeUp'],
  ]),
  N8: withMascot([
    ['title', 'fadeUp'],
    ['partnerChip', 'fadeUp'],
    ['holdButton', 'fadeUp'],
  ]),
  N9: withMascot([
    ['title', 'fadeUp'],
    ['message', 'fadeUp'],
    ['primaryAction', 'fadeUp'],
  ]),
  N10: plain([
    ['dimmer', 'none'],
    ['dialog', 'pop'],
    ['dialogActions', 'fadeUp'],
  ]),
  N11: withMascot(STATUS_MESSAGE),
  N12: withMascot(STATUS_MESSAGE),
  P1: plain([
    ['header', 'fadeUp'],
    ['avatar', 'pop'],
    ['statTiles', 'pop'],
    ['editButton', 'fadeUp'],
  ]),
  P2: plain([
    ['header', 'fadeUp'],
    ['avatar', 'none'],
    ['nameField', 'fadeUp'],
    ['inlineError', 'fadeUp'],
    ['saveButton', 'fadeUp'],
  ]),
  P3: plain(SETTINGS_LIST),
  S1: plain(QUESTION_LONG),
  S2: plain([
    ['header', 'fadeUp'],
    ['livesRow', 'pop'],
    ['readTimeBar', 'fadeUp'],
    ['scenarioCard', 'fadeUp'],
    ['answerCards', 'fadeUp'],
  ]),
  S3: plain([['header', 'fadeUp'], ['turnLabel', 'pop'], ...QUESTION_LONG.slice(1)]),
  S4: plain([['header', 'fadeUp'], ['roleChip', 'pop'], ...QUESTION_LONG.slice(1)]),
  S5: plain([['header', 'fadeUp'], ['stepIndicator', 'fadeUp'], ...QUESTION_LONG.slice(1)]),
  S6: plain([
    ['header', 'fadeUp'],
    ['matchBanner', 'pop'],
    ['longAnswerCards', 'fadeUp'],
    ['syncMeter', 'fadeUp'],
  ]),
  S7: plain([
    ['header', 'fadeUp'],
    ['timeBar', 'fadeUp'],
    ['cardTop', 'slideIn'],
    ['orChip', 'pop'],
    ['cardBottom', 'slideIn'],
  ]),
  S8: plain([
    ['header', 'fadeUp'],
    ['sceneThemeCard', 'fadeUp'],
    ['canvasFrame', 'pop'],
    ['toolbar', 'fadeUp'],
  ]),
  W1: hero([
    ['onboardingTitle', 'fadeUp'],
    ['stepDots', 'fadeUp'],
    ['nextButton', 'fadeUp'],
  ]),
  W2: plain([
    ['header', 'fadeUp'],
    ['consentCard', 'fadeUp'],
    ['toggles', 'fadeUp'],
    ['agreeButton', 'fadeUp'],
  ]),
  W3: plain([
    ['header', 'fadeUp'],
    ['modeCarousel', 'slideIn'],
    ['ruleCards', 'fadeUp'],
  ]),
  W4: hero([
    ['modeTitle', 'fadeUp'],
    ['teamCards', 'fadeUp'],
    ['hintText', 'fadeUp'],
  ]),
  W5: plain(ROUND_RESULT),
  W6: plain([
    ['header', 'fadeUp'],
    ['historyList', 'fadeUp'],
  ]),
  W7: plain([
    ['dimmer', 'none'],
    ['dialog', 'pop'],
    ['dialogActions', 'fadeUp'],
  ]),
  W8: plain([
    ['header', 'fadeUp'],
    ['warningCard', 'fadeUp'],
    ['confirmField', 'fadeUp'],
    ['deleteButton', 'fadeUp'],
  ]),
  W9: withMascot([
    ['title', 'fadeUp'],
    ['message', 'fadeUp'],
    ['allowButton', 'fadeUp'],
    ['laterButton', 'fadeUp'],
  ]),
} as const satisfies Record<string, ScreenChoreography>;

// Kode layar kanvas yang tersedia.
export type ScreenCode = keyof typeof SCREEN_CHOREOGRAPHY;

// Daftar kode layar dalam urutan kanvas, untuk uji kelengkapan.
export const SCREEN_CODES = Object.keys(SCREEN_CHOREOGRAPHY) as readonly ScreenCode[];

// Lite Mode: semua elemen langsung tampil tanpa transisi.
export const SCREEN_LITE = { animated: false, elementMs: 0, staggerMs: 0 } as const;

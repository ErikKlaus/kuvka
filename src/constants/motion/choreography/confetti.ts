import type { ColorToken, ConfettiPresetName, ConfettiShape, Range } from './types';

// Batas partikel confetti per layar dari anggaran bagian 19.2.
export const CONFETTI_MAX_PARTICLES = 24;

// Rentang durasi hidup partikel dalam milidetik.
export const CONFETTI_DURATION_MS: Range = [1400, 2200];

// Konversi derajat ke radian untuk arah semburan.
const DEG_TO_RAD = Math.PI / 180;

// Pembagi untuk mengubah bilangan 32-bit tak bertanda menjadi pecahan 0 sampai 1.
const UINT32_RANGE = 4294967296;

// Konstanta mulberry32 yang baku.
const MULBERRY_INCREMENT = 0x6d2b79f5;

// Satu preset confetti: jumlah, tampilan, arah semburan, dan fisika.
export interface ConfettiPreset {
  readonly count: number;
  readonly palette: readonly ColorToken[];
  readonly shapes: readonly ConfettiShape[];
  readonly originX: number;
  readonly originY: number;
  readonly angleDeg: number;
  readonly spreadDeg: number;
  readonly speedPxPerSec: Range;
  readonly sizePx: Range;
  readonly gravityPxPerSec2: number;
  readonly drag: number;
  readonly spinDegPerSec: Range;
  readonly delayMaxMs: number;
}

// Preset confetti. Titik asal relatif terhadap layar, sudut 270 berarti ke atas.
export const CONFETTI_PRESETS = {
  MATCH: {
    count: 18,
    palette: ['pink-400', 'pink-300', 'butter-300', 'periwinkle-300'],
    shapes: ['heart', 'circle', 'roundedSquare'],
    originX: 0.5,
    originY: 0.42,
    angleDeg: 270,
    spreadDeg: 70,
    speedPxPerSec: [260, 520],
    sizePx: [8, 14],
    gravityPxPerSec2: 620,
    drag: 1.6,
    spinDegPerSec: [-240, 240],
    delayMaxMs: 80,
  },
  WINNER: {
    count: 24,
    palette: ['butter-300', 'pink-400', 'mint-300', 'periwinkle-300', 'lavender-200'],
    shapes: ['circle', 'roundedSquare', 'heart'],
    originX: 0.5,
    originY: 0.3,
    angleDeg: 270,
    spreadDeg: 110,
    speedPxPerSec: [320, 640],
    sizePx: [8, 16],
    gravityPxPerSec2: 700,
    drag: 1.4,
    spinDegPerSec: [-360, 360],
    delayMaxMs: 160,
  },
  PERFECT_SYNC: {
    count: 22,
    palette: ['pink-400', 'pink-500', 'pink-200', 'butter-300'],
    shapes: ['heart', 'heart', 'circle'],
    originX: 0.5,
    originY: 0.4,
    angleDeg: 270,
    spreadDeg: 150,
    speedPxPerSec: [220, 480],
    sizePx: [10, 18],
    gravityPxPerSec2: 380,
    drag: 1.9,
    spinDegPerSec: [-180, 180],
    delayMaxMs: 240,
  },
  NEW_HIGH_SCORE: {
    count: 20,
    palette: ['butter-300', 'periwinkle-300', 'mint-300'],
    shapes: ['circle', 'roundedSquare'],
    originX: 0.5,
    originY: 0.2,
    angleDeg: 90,
    spreadDeg: 80,
    speedPxPerSec: [180, 420],
    sizePx: [8, 12],
    gravityPxPerSec2: 520,
    drag: 1.2,
    spinDegPerSec: [-300, 300],
    delayMaxMs: 120,
  },
  LEVEL_UP: {
    count: 16,
    palette: ['mint-300', 'butter-300', 'periwinkle-300'],
    shapes: ['roundedSquare', 'circle'],
    originX: 0.5,
    originY: 0.55,
    angleDeg: 270,
    spreadDeg: 40,
    speedPxPerSec: [360, 600],
    sizePx: [8, 12],
    gravityPxPerSec2: 760,
    drag: 1.8,
    spinDegPerSec: [-200, 200],
    delayMaxMs: 60,
  },
} as const satisfies Record<ConfettiPresetName, ConfettiPreset>;

// Satu partikel hasil rencana: posisi relatif, kecepatan awal, fisika, dan waktu.
export interface ConfettiParticle {
  readonly shape: ConfettiShape;
  readonly color: ColorToken;
  readonly sizePx: number;
  readonly originX: number;
  readonly originY: number;
  readonly vxPxPerSec: number;
  readonly vyPxPerSec: number;
  readonly gravityPxPerSec2: number;
  readonly drag: number;
  readonly rotationDeg: number;
  readonly spinDegPerSec: number;
  readonly delayMs: number;
  readonly durationMs: number;
}

// Generator angka acak mulberry32: seed sama menghasilkan urutan sama.
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + MULBERRY_INCREMENT) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / UINT32_RANGE;
  };
}

// Ambil nilai acak dalam rentang dari generator.
function between(rng: () => number, range: Range): number {
  return range[0] + (range[1] - range[0]) * rng();
}

// Ambil satu elemen acak dari daftar tidak kosong.
function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)] as T;
}

// Buat satu partikel dari preset dan generator.
function makeParticle(preset: ConfettiPreset, rng: () => number): ConfettiParticle {
  const angle = (preset.angleDeg + (rng() - 0.5) * preset.spreadDeg) * DEG_TO_RAD;
  const speed = between(rng, preset.speedPxPerSec);
  return {
    shape: pick(rng, preset.shapes),
    color: pick(rng, preset.palette),
    sizePx: between(rng, preset.sizePx),
    originX: preset.originX,
    originY: preset.originY,
    vxPxPerSec: Math.cos(angle) * speed,
    vyPxPerSec: Math.sin(angle) * speed,
    gravityPxPerSec2: preset.gravityPxPerSec2,
    drag: preset.drag,
    rotationDeg: rng() * 360,
    spinDegPerSec: between(rng, preset.spinDegPerSec),
    delayMs: rng() * preset.delayMaxMs,
    durationMs: between(rng, CONFETTI_DURATION_MS),
  };
}

// Rencana confetti murni dan deterministik, O(n), paling banyak 24 partikel.
export function confettiPlan(
  preset: ConfettiPresetName,
  seed: number,
): readonly ConfettiParticle[] {
  const config: ConfettiPreset = CONFETTI_PRESETS[preset];
  const rng = mulberry32(seed);
  const count = Math.min(config.count, CONFETTI_MAX_PARTICLES);
  const plan: ConfettiParticle[] = new Array<ConfettiParticle>(count);
  for (let i = 0; i < count; i += 1) plan[i] = makeParticle(config, rng);
  return plan;
}

// Offset partikel pada detik t sejak mulai: gerak dengan drag linear dan gravitasi tetap.
export function confettiOffset(
  p: ConfettiParticle,
  seconds: number,
): readonly [x: number, y: number] {
  const decay = (1 - Math.exp(-p.drag * seconds)) / p.drag;
  const x = p.vxPxPerSec * decay;
  const y =
    (p.vyPxPerSec + p.gravityPxPerSec2 / p.drag) * decay - (p.gravityPxPerSec2 / p.drag) * seconds;
  return [x, y];
}

// Opasitas partikel: penuh lalu memudar pada porsi akhir durasi.
export const CONFETTI_FADE_START = 0.7;

// Lite Mode mematikan confetti seluruhnya sesuai bagian 19.4.
export const CONFETTI_LITE = { enabled: false } as const;

// Batas data goresan satu gambar.
export const DRAWING_LIMITS = {
  maxStrokes: 300,
  maxPoints: 4000,
  maxJsonBytes: 24 * 1024,
  coordMin: 0,
  coordMax: 1000,
  minPointDistance: 4,
} as const;

// Jumlah gambar tersimpan maksimum per pemain.
export const MAX_DRAWINGS_PER_PLAYER = 100;

// Jumlah pasang gambar per muatan Gallery.
export const GALLERY_PAGE_PAIRS = 12;

// Pengiriman otomatis sebelum tenggat, milidetik.
export const DOODLE_AUTO_SUBMIT_LEAD_MS = 1000;

// Warna goresan yang memakai token tema.
export const STROKE_TOKEN_COLORS = ['plum-900', 'pink-500'] as const;

// Warna goresan heksa, hanya untuk goresan (modul ini tidak boleh impor tema).
export const STROKE_HEX_COLORS = {
  orange: '#F59E0B',
  green: '#34B27B',
  blue: '#5B8DEF',
  brown: '#92400E',
} as const;

// Enam warna goresan sah: dua token dan empat heksa.
export const STROKE_COLORS = [
  ...STROKE_TOKEN_COLORS,
  ...Object.values(STROKE_HEX_COLORS),
] as const;

// Tipe union warna goresan.
export type StrokeColor = (typeof STROKE_COLORS)[number];

// Dua ukuran kuas.
export const BRUSH_SIZES = ['THIN', 'THICK'] as const;

// Tipe union ukuran kuas.
export type BrushSize = (typeof BRUSH_SIZES)[number];

// Reaksi pada gambar pasangan.
export const DRAWING_REACTIONS = ['CUTE', 'LOL', 'MASTERPIECE'] as const;

// Tipe union reaksi.
export type DrawingReaction = (typeof DRAWING_REACTIONS)[number];

// Kategori tema Doodle Date.
export const DOODLE_CATEGORIES = ['animals', 'plants', 'objects'] as const;

// Tipe union kategori tema.
export type DoodleCategory = (typeof DOODLE_CATEGORIES)[number];

// Satu titik goresan, koordinat bilangan bulat 0 sampai 1000.
export type StrokePoint = readonly [number, number];

// Satu goresan: warna, kuas, dan titik.
export interface Stroke {
  readonly color: StrokeColor;
  readonly size: BrushSize;
  readonly points: readonly StrokePoint[];
}

// Memeriksa koordinat bilangan bulat dalam rentang.
export function isValidCoord(value: number): boolean {
  return (
    Number.isInteger(value) && value >= DRAWING_LIMITS.coordMin && value <= DRAWING_LIMITS.coordMax
  );
}

// Memeriksa satu goresan: warna, kuas, titik dan koordinat. O(p) untuk p titik.
function isValidStroke(stroke: Stroke): boolean {
  return (
    (STROKE_COLORS as readonly string[]).includes(stroke.color) &&
    (BRUSH_SIZES as readonly string[]).includes(stroke.size) &&
    stroke.points.length > 0 &&
    stroke.points.every(([x, y]) => isValidCoord(x) && isValidCoord(y))
  );
}

// Memvalidasi seluruh gambar terhadap batas jumlah, ukuran JSON, dan struktur. O(p) untuk p titik.
export function isValidDrawing(strokes: readonly Stroke[]): boolean {
  const pointCount = strokes.reduce((sum, s) => sum + s.points.length, 0);
  const bytes = new TextEncoder().encode(JSON.stringify(strokes)).length;
  return (
    strokes.length <= DRAWING_LIMITS.maxStrokes &&
    pointCount <= DRAWING_LIMITS.maxPoints &&
    bytes <= DRAWING_LIMITS.maxJsonBytes &&
    strokes.every(isValidStroke)
  );
}

// Memeriksa apakah titik baru cukup jauh dari titik sebelumnya.
export function isFarEnough(prev: StrokePoint, next: StrokePoint): boolean {
  return Math.hypot(next[0] - prev[0], next[1] - prev[1]) >= DRAWING_LIMITS.minPointDistance;
}

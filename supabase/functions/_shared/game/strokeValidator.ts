import {
  BRUSH_SIZES,
  DRAWING_LIMITS,
  STROKE_COLORS,
  isValidCoord,
  isValidDrawing,
} from './doodle.ts';
import type { Stroke } from './doodle.ts';

export type StrokeValidationError =
  | 'TOO_MANY_STROKES'
  | 'TOO_MANY_POINTS'
  | 'PAYLOAD_TOO_LARGE'
  | 'INVALID_COLOR'
  | 'INVALID_BRUSH'
  | 'EMPTY_POINTS'
  | 'INVALID_COORD';

export type StrokeValidationResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: StrokeValidationError };

// Validasi data goresan Doodle Date terhadap struktur, rentang 0-1000, warna, kuas, dan batas ukuran. O(p)
export function validateStrokes(strokes: readonly Stroke[]): StrokeValidationResult {
  if (strokes.length > DRAWING_LIMITS.maxStrokes) {
    return { ok: false, reason: 'TOO_MANY_STROKES' };
  }

  let totalPoints = 0;
  for (const stroke of strokes) {
    if (!(STROKE_COLORS as readonly string[]).includes(stroke.color)) {
      return { ok: false, reason: 'INVALID_COLOR' };
    }
    if (!(BRUSH_SIZES as readonly string[]).includes(stroke.size)) {
      return { ok: false, reason: 'INVALID_BRUSH' };
    }
    if (stroke.points.length === 0) {
      return { ok: false, reason: 'EMPTY_POINTS' };
    }
    for (const [x, y] of stroke.points) {
      if (!isValidCoord(x) || !isValidCoord(y)) {
        return { ok: false, reason: 'INVALID_COORD' };
      }
      totalPoints += 1;
    }
  }

  if (totalPoints > DRAWING_LIMITS.maxPoints) {
    return { ok: false, reason: 'TOO_MANY_POINTS' };
  }

  const bytes = new TextEncoder().encode(JSON.stringify(strokes)).length;
  if (bytes > DRAWING_LIMITS.maxJsonBytes) {
    return { ok: false, reason: 'PAYLOAD_TOO_LARGE' };
  }

  return isValidDrawing(strokes) ? { ok: true } : { ok: false, reason: 'INVALID_COORD' };
}

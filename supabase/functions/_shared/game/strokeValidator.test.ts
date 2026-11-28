import type { Stroke } from './doodle.ts';
import { validateStrokes } from './strokeValidator.ts';

describe('strokeValidator', () => {
  it('rejects a coordinate above 1000 and an unknown color', () => {
    const badCoord: Stroke[] = [{ color: 'plum-900', size: 'THIN', points: [[1001, 500]] }];
    expect(validateStrokes(badCoord)).toEqual({ ok: false, reason: 'INVALID_COORD' });

    const badColor = [
      { color: '#000000', size: 'THIN', points: [[10, 10]] },
    ] as unknown as Stroke[];
    expect(validateStrokes(badColor)).toEqual({ ok: false, reason: 'INVALID_COLOR' });
  });

  it('rejects 301 strokes, 4001 points, and a payload over 24 KB', () => {
    const tooManyStrokes: Stroke[] = Array.from({ length: 301 }, () => ({
      color: 'plum-900',
      size: 'THIN',
      points: [[10, 10]],
    }));
    expect(validateStrokes(tooManyStrokes)).toEqual({ ok: false, reason: 'TOO_MANY_STROKES' });

    const tooManyPoints: Stroke[] = [
      {
        color: 'pink-500',
        size: 'THICK',
        points: Array.from({ length: 4001 }, (_, i) => [i % 1000, 10] as const),
      },
    ];
    expect(validateStrokes(tooManyPoints)).toEqual({ ok: false, reason: 'TOO_MANY_POINTS' });

    const hugePayload: Stroke[] = Array.from({ length: 280 }, () => ({
      color: '#5B8DEF',
      size: 'THICK',
      points: Array.from({ length: 12 }, (_, i) => [100 + i * 10, 200 + i * 10] as const),
    }));
    expect(validateStrokes(hugePayload)).toEqual({ ok: false, reason: 'PAYLOAD_TOO_LARGE' });
  });
});

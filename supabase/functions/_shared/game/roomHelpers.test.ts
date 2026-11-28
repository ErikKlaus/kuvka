import { mulberry32 } from './arcade.ts';
import { generateRoomCode, pickNextHost } from './roomHelpers.ts';

describe('roomHelpers', () => {
  it('never emits 0 O 1 I and always returns six characters', () => {
    const rng = mulberry32(42);
    for (let i = 0; i < 200; i += 1) {
      const code = generateRoomCode(rng);
      expect(code).toHaveLength(6);
      expect(/[01OI]/.test(code)).toBe(false);
    }
  });

  it('picks the earliest joined human and skips bots', () => {
    const next = pickNextHost(
      [
        { id: 'host', isBot: false, joinedAtMs: 100 },
        { id: 'bot1', isBot: true, joinedAtMs: 150 },
        { id: 'p2', isBot: false, joinedAtMs: 300 },
        { id: 'p3', isBot: false, joinedAtMs: 200 },
      ],
      'host',
    );
    expect(next).toBe('p3');
  });
});

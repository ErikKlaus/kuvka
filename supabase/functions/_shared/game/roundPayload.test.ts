import { buildRoundStartedPayload } from './questionEngine.ts';
import { isPayloadWithinLimit } from './realtimeEvents.ts';

describe('round.started payload budget', () => {
  it('stays under 1 KB for the longest Quick question and contains no is_correct field', () => {
    const payload = buildRoundStartedPayload({
      roundNo: 3,
      questionId: 'q-123456',
      context: null,
      text: 'A'.repeat(90),
      choices: [
        { id: 'c1', text: 'B'.repeat(24), is_correct: true },
        { id: 'c2', text: 'C'.repeat(24), is_correct: false },
        { id: 'c3', text: 'D'.repeat(24), is_correct: false },
        { id: 'c4', text: 'E'.repeat(24), is_correct: false },
      ],
      imagePath: 'flags/jp.svg',
      answersOpenMs: 1700000000000,
      deadlineMs: 1700000010000,
      serverNowMs: 1700000000000,
      responderIds: ['p1', 'p2', 'p3', 'p4'],
      botLockMs: { b1: 4200 },
    });

    expect(isPayloadWithinLimit(payload, false)).toBe(true);
    expect(JSON.stringify(payload)).not.toContain('is_correct');
  });

  it('stays under 2 KB for the longest Study Case question', () => {
    const payload = buildRoundStartedPayload({
      roundNo: 4,
      questionId: 'q-study-99',
      context: 'K'.repeat(240),
      text: 'T'.repeat(140),
      choices: [
        { id: 'c1', text: '1'.repeat(90), is_correct: true },
        { id: 'c2', text: '2'.repeat(90), is_correct: false },
        { id: 'c3', text: '3'.repeat(90), is_correct: false },
        { id: 'c4', text: '4'.repeat(90), is_correct: false },
      ],
      imagePath: null,
      answersOpenMs: 1700000006000,
      deadlineMs: 1700000036000,
      serverNowMs: 1700000000000,
      responderIds: ['p1', 'p2', 'p3', 'p4'],
      botLockMs: { b1: 14000 },
    });

    expect(isPayloadWithinLimit(payload, true)).toBe(true);
    expect(JSON.stringify(payload)).not.toContain('is_correct');
  });
});

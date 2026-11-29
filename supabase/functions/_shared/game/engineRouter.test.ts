import { handleEngineRequest } from './engineRouter.ts';
import type {
  EngineDeps,
  EnginePlayerRow,
  EngineQuestionRow,
  EngineRoomRow,
} from './engineRouter.ts';
import { defaultSettingsFor } from './roomSettings.ts';

function createMockDeps(overrides: Partial<EngineDeps> = {}): {
  deps: EngineDeps;
  broadcasts: { channel: string; event: string; payload: unknown }[];
} {
  const broadcasts: { channel: string; event: string; payload: unknown }[] = [];
  const room: EngineRoomRow = {
    id: 'room-1',
    hostId: 'u1',
    status: 'LOBBY',
    roundNo: 0,
    settings: defaultSettingsFor('SPEED_BATTLE'),
    questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
    seed: 123,
  };
  const players: EnginePlayerRow[] = [
    { id: 'p1', userId: 'u1', isBot: false, isReady: true, team: null, score: 0, lives: 3 },
    { id: 'p2', userId: 'u2', isBot: false, isReady: true, team: null, score: 0, lives: 3 },
  ];
  const question: EngineQuestionRow = {
    id: 'q1',
    style: 'QUICK',
    context: null,
    text: 'Planet terdekat dari Matahari?',
    imagePath: null,
    choices: [
      { id: 'c1', text: 'Merkurius', isCorrect: true },
      { id: 'c2', text: 'Venus', isCorrect: false },
      { id: 'c3', text: 'Mars', isCorrect: false },
      { id: 'c4', text: 'Bumi', isCorrect: false },
    ],
  };

  const deps: EngineDeps = {
    getRoom: async () => room,
    getPlayers: async () => players,
    listPlayableQuestionIds: async () => [
      'q1',
      'q2',
      'q3',
      'q4',
      'q5',
      'q6',
      'q7',
      'q8',
      'q9',
      'q10',
    ],
    getQuestion: async () => question,
    getAnswers: async () => [
      { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 2000 },
      { playerId: 'p2', kind: 'ANSWER', choiceId: 'c2', value: null, elapsedMs: 3000 },
    ],
    applySettings: async () => true,
    applyRoundStart: async () => ({
      answersOpenMs: 1000,
      deadlineMs: 11000,
      serverNowMs: 1000,
    }),
    applyRoundResult: async () => true,
    broadcast: async (channel, event, payload) => {
      broadcasts.push({ channel, event, payload });
    },
    nowMs: () => 1700000000000,
    ...overrides,
  };

  return { deps, broadcasts };
}

describe('handleEngineRequest', () => {
  it('menolak bukan anggota room dengan NOT_MEMBER', async () => {
    const { deps } = createMockDeps();
    const res = await handleEngineRequest('stranger', { action: 'start', roomId: 'room-1' }, deps);
    expect(res).toEqual({ ok: false, status: 403, code: 'NOT_MEMBER' });
  });

  it('menolak configure dari non-Host dengan NOT_HOST', async () => {
    const { deps } = createMockDeps();
    const res = await handleEngineRequest(
      'u2',
      { action: 'configure', roomId: 'room-1', settings: defaultSettingsFor('SPEED_BATTLE') },
      deps,
    );
    expect(res).toEqual({ ok: false, status: 403, code: 'NOT_HOST' });
  });

  it('memulai permainan dan menyiarkan round.started tanpa is_correct', async () => {
    const { deps, broadcasts } = createMockDeps();
    const res = await handleEngineRequest('u1', { action: 'start', roomId: 'room-1' }, deps);
    expect(res).toMatchObject({ ok: true, data: { roundNo: 1 } });
    expect(broadcasts).toHaveLength(1);
    expect(broadcasts[0]?.event).toBe('round.started');
    expect(JSON.stringify(broadcasts[0]?.payload)).not.toContain('is_correct');
    expect(JSON.stringify(broadcasts[0]?.payload)).not.toContain('isCorrect');
  });

  it('menutup ronde aktif, menghitung skor, dan menyiarkan round.closed', async () => {
    const { deps, broadcasts } = createMockDeps({
      getRoom: async () => ({
        id: 'room-1',
        hostId: 'u1',
        status: 'QUESTION',
        roundNo: 1,
        settings: { ...defaultSettingsFor('SPEED_BATTLE'), rounds: 5 },
        questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
        seed: 123,
      }),
    });
    const res = await handleEngineRequest(
      'u1',
      { action: 'close', roomId: 'room-1', roundNo: 1 },
      deps,
    );
    expect(res).toMatchObject({
      ok: true,
      data: {
        nextStatus: 'REVEAL',
        roundClosed: { round_no: 1, correct_choice_id: 'c1', round_scores: { p1: 180, p2: 0 } },
      },
    });
    expect(broadcasts[0]?.event).toBe('round.closed');
  });

  it('menyiarkan game.finished pada ronde terakhir', async () => {
    const { deps, broadcasts } = createMockDeps({
      getRoom: async () => ({
        id: 'room-1',
        hostId: 'u1',
        status: 'QUESTION',
        roundNo: 5,
        settings: { ...defaultSettingsFor('SPEED_BATTLE'), rounds: 5 },
        questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
        seed: 123,
      }),
    });
    const res = await handleEngineRequest(
      'u1',
      { action: 'close', roomId: 'room-1', roundNo: 5 },
      deps,
    );
    expect(res).toMatchObject({
      ok: true,
      data: {
        nextStatus: 'FINISHED',
        roundClosed: { round_no: 5 },
        gameFinished: { round_no: 5, winner_ids: ['p1'] },
      },
    });
    expect(broadcasts.map((b) => b.event)).toEqual(['round.closed', 'game.finished']);
  });

  it('mengembalikan STATUS_CONFLICT jika CAS applyRoundResult ditolak', async () => {
    const { deps } = createMockDeps({
      getRoom: async () => ({
        id: 'room-1',
        hostId: 'u1',
        status: 'QUESTION',
        roundNo: 1,
        settings: defaultSettingsFor('SPEED_BATTLE'),
        questionIds: ['q1'],
        seed: 123,
      }),
      applyRoundResult: async () => false,
    });
    const res = await handleEngineRequest(
      'u1',
      { action: 'close', roomId: 'room-1', roundNo: 1 },
      deps,
    );
    expect(res).toEqual({ ok: false, status: 409, code: 'STATUS_CONFLICT' });
  });

  it('mengirim durationMs 0, readMs 0, dan deadline_ms null saat start pada mode untimed (KYP dan H2H)', async () => {
    let capturedDurationMs = -1;
    let capturedReadMs = -1;
    const { deps, broadcasts } = createMockDeps({
      getRoom: async () => ({
        id: 'room-1',
        hostId: 'u1',
        status: 'LOBBY',
        roundNo: 0,
        settings: { ...defaultSettingsFor('KNOW_YOUR_PARTNER'), answerTime: 15, rounds: 5 },
        questionIds: [],
        seed: 123,
      }),
      getQuestion: async () => ({
        id: 'q1',
        style: 'STUDY_CASE',
        context: 'Situasi santai tanpa buru-buru.',
        text: 'Kalau lagi capek, {subject} paling butuh apa?',
        imagePath: null,
        choices: [
          { id: 'c1', text: 'Dipeluk', isCorrect: false },
          { id: 'c2', text: 'Ngobrol', isCorrect: false },
          { id: 'c3', text: 'Me time', isCorrect: false },
          { id: 'c4', text: 'Jajan', isCorrect: false },
        ],
      }),
      applyRoundStart: async (input) => {
        capturedDurationMs = input.durationMs;
        capturedReadMs = input.readMs;
        return {
          answersOpenMs: 1000,
          deadlineMs: input.durationMs > 0 ? 1000 + input.durationMs : null,
          serverNowMs: 1000,
        };
      },
    });
    const res = await handleEngineRequest('u1', { action: 'start', roomId: 'room-1' }, deps);
    expect(res).toMatchObject({
      ok: true,
      data: { roundNo: 1, round: { deadline_ms: null } },
    });
    expect(capturedDurationMs).toBe(0);
    expect(capturedReadMs).toBe(0);
    expect(broadcasts[0]?.payload).toMatchObject({ deadline_ms: null });
  });

  it('menyertakan partner_recap dan perfect_sync_pairs saat close pada Know Your Partner', async () => {
    const { deps, broadcasts } = createMockDeps({
      getRoom: async () => ({
        id: 'room-1',
        hostId: 'u1',
        status: 'QUESTION',
        roundNo: 1,
        settings: { ...defaultSettingsFor('KNOW_YOUR_PARTNER'), answerTime: 15, rounds: 5 },
        questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
        seed: 123,
      }),
      getQuestion: async () => ({
        id: 'q1',
        style: 'QUICK',
        context: null,
        text: 'Kalau lagi bad mood, {subject} paling butuh apa?',
        imagePath: null,
        choices: [
          { id: 'c1', text: 'Dipeluk', isCorrect: false },
          { id: 'c2', text: 'Ditemenin ngobrol', isCorrect: false },
          { id: 'c3', text: 'Me time', isCorrect: false },
          { id: 'c4', text: 'Dibeliin makanan', isCorrect: false },
        ],
      }),
      getAnswers: async () => [
        { playerId: 'p1', kind: 'ANSWER', choiceId: 'c1', value: null, elapsedMs: 3000 },
        { playerId: 'p2', kind: 'ANSWER', choiceId: 'c4', value: null, elapsedMs: 4000 },
        { playerId: 'p1', kind: 'GUESS', choiceId: 'c4', value: null, elapsedMs: 8000 },
        { playerId: 'p2', kind: 'GUESS', choiceId: 'c1', value: null, elapsedMs: 9000 },
      ],
    });

    const res = await handleEngineRequest(
      'u1',
      { action: 'close', roomId: 'room-1', roundNo: 1 },
      deps,
    );
    expect(res).toMatchObject({
      ok: true,
      data: {
        nextStatus: 'REVEAL',
        roundClosed: {
          round_no: 1,
          correct_choice_id: null,
          matches: { p1: true, p2: true },
          round_scores: { p1: 150, p2: 150 },
          partner_recap: {
            p1: { answer_choice_id: 'c1', guess_choice_id: 'c4' },
            p2: { answer_choice_id: 'c4', guess_choice_id: 'c1' },
          },
          perfect_sync_pairs: ['A'],
        },
      },
    });
    expect(broadcasts[0]?.event).toBe('round.closed');
    expect(broadcasts[0]?.payload).toMatchObject({
      partner_recap: {
        p1: { answer_choice_id: 'c1', guess_choice_id: 'c4' },
        p2: { answer_choice_id: 'c4', guess_choice_id: 'c1' },
      },
      perfect_sync_pairs: ['A'],
    });
  });
});

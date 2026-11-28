import { mulberry32 } from './arcade.ts';
import {
  computeRoundTiming,
  isPlayableQuestion,
  pickQuestionIds,
  planRounds,
  shuffleChoices,
} from './questionEngine.ts';

describe('pickQuestionIds', () => {
  it('returns distinct ids and never exceeds the pool', () => {
    const pool = ['q1', 'q2', 'q3', 'q4', 'q5'];
    const picked = pickQuestionIds(pool, 3, mulberry32(7));
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);

    const capped = pickQuestionIds(pool, 10, mulberry32(7));
    expect(capped).toHaveLength(5);
  });
});

describe('planRounds', () => {
  it('follows the 60 percent Study Case chance on Mixed', () => {
    const plan = planRounds(1000, 'MIXED', mulberry32(1234));
    const studyCaseCount = plan.filter((k) => k === 'STUDY_CASE').length;
    expect(Math.abs(studyCaseCount / 1000 - 0.6)).toBeLessThanOrEqual(0.05);
  });
});

describe('isPlayableQuestion', () => {
  it('rejects an option longer than 24 chars on a quick question', () => {
    expect(
      isPlayableQuestion({
        isActive: true,
        modeGroup: 'KEYED',
        style: 'QUICK',
        context: null,
        text: 'Planet terdekat dari Matahari?',
        choices: [
          { text: 'Merkurius', isCorrect: true },
          { text: 'Opsi ini sengaja dibuat lebih dari 24 karakter', isCorrect: false },
          { text: 'Mars', isCorrect: false },
          { text: 'Bumi', isCorrect: false },
        ],
      }),
    ).toBe(false);
  });

  it('skips a Study Case without context and a keyed question with two correct options', () => {
    expect(
      isPlayableQuestion({
        isActive: true,
        modeGroup: 'KEYED',
        style: 'STUDY_CASE',
        context: '',
        text: 'Langkah paling aman yang perlu kamu lakuin?',
        choices: [
          { text: 'Jangan dibuka, blokir nomornya, lalu cek resi resmi.', isCorrect: true },
          { text: 'Buka file-nya sebentar lalu langsung dihapus aja.', isCorrect: false },
          { text: 'Balas dan minta dia kirim ulang lewat email kantor.', isCorrect: false },
          { text: 'Terusin ke grup keluarga buat ditanyain bareng dulu.', isCorrect: false },
        ],
      }),
    ).toBe(false);

    expect(
      isPlayableQuestion({
        isActive: true,
        modeGroup: 'KEYED',
        style: 'QUICK',
        context: null,
        text: 'Ibu kota Jepang?',
        choices: [
          { text: 'Tokyo', isCorrect: true },
          { text: 'Kyoto', isCorrect: true },
          { text: 'Osaka', isCorrect: false },
          { text: 'Seoul', isCorrect: false },
        ],
      }),
    ).toBe(false);
  });

  it('requires {subject} on PARTNER questions and accepts valid DRAW prompts', () => {
    expect(
      isPlayableQuestion({
        isActive: true,
        modeGroup: 'PARTNER',
        style: 'QUICK',
        context: null,
        text: 'Date ideal versi kamu?',
        choices: [
          { text: 'Nonton film', isCorrect: false },
          { text: 'Kulineran', isCorrect: false },
          { text: 'Staycation', isCorrect: false },
          { text: 'Jalan ke alam', isCorrect: false },
        ],
      }),
    ).toBe(false);

    expect(
      isPlayableQuestion({
        isActive: true,
        modeGroup: 'DRAW',
        style: 'QUICK',
        context: null,
        text: 'Kucing',
        choices: [],
      }),
    ).toBe(true);
  });
});

describe('computeRoundTiming & shuffleChoices', () => {
  it('menambahkan waktu baca 6 detik khusus Study Case dan menjaga urutan acak deterministik', () => {
    const quick = computeRoundTiming(1000, 10, 'QUICK');
    expect(quick).toEqual({
      answersOpenMs: 1000,
      deadlineMs: 11000,
      readMs: 0,
      durationMs: 10000,
    });

    const study = computeRoundTiming(1000, 30, 'STUDY_CASE');
    expect(study).toEqual({
      answersOpenMs: 7000,
      deadlineMs: 37000,
      readMs: 6000,
      durationMs: 30000,
    });

    const items = ['A', 'B', 'C', 'D'];
    expect(shuffleChoices(items, mulberry32(42))).toEqual(shuffleChoices(items, mulberry32(42)));
    expect([...shuffleChoices(items, mulberry32(42))].sort()).toEqual(items);
  });
});

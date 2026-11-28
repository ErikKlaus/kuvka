import { buildRoundStartedPayload } from './questionEngine.ts';
import { isPayloadWithinLimit } from './realtimeEvents.ts';

describe('modeBudgets (MODE-33)', () => {
  it('menjaga payload round.started tetap di bawah batas 1 KB Quick dan 2 KB Study Case', () => {
    const quickPayload = buildRoundStartedPayload({
      roundNo: 1,
      questionId: 'q-quick-1',
      context: null,
      text: 'Planet terdekat dari Matahari?',
      choices: [
        { id: 'c1', text: 'Merkurius' },
        { id: 'c2', text: 'Venus' },
        { id: 'c3', text: 'Mars' },
        { id: 'c4', text: 'Bumi' },
      ],
      imagePath: null,
      answersOpenMs: 1700000000000,
      deadlineMs: 1700000010000,
      serverNowMs: 1700000000000,
      responderIds: ['p1', 'p2'],
      botLockMs: {},
    });
    expect(isPayloadWithinLimit(quickPayload, false)).toBe(true);

    const studyPayload = buildRoundStartedPayload({
      roundNo: 2,
      questionId: 'q-study-1',
      context:
        'Kamu dan pasangan merencanakan liburan akhir tahun tetapi anggaran terbatas karena ada kebutuhan mendesak bulan depan.',
      text: 'Langkah mana yang paling bikin kalian tenang mengambil keputusan bersama?',
      choices: [
        {
          id: 'c1',
          text: 'Bikin daftar prioritas bareng lalu sesuaikan destinasi dengan anggaran',
        },
        {
          id: 'c2',
          text: 'Tunda liburan ke bulan depan sambil sisihkan tabungan khusus jalan-jalan',
        },
        {
          id: 'c3',
          text: 'Pilih staycation dekat rumah supaya tetap istirahat tanpa keluar biaya besar',
        },
        {
          id: 'c4',
          text: 'Bagi pos kebutuhan pokok dulu baru lihat sisa dana yang aman dipakai liburan',
        },
      ],
      imagePath: null,
      answersOpenMs: 1700000006000,
      deadlineMs: 1700000036000,
      serverNowMs: 1700000000000,
      responderIds: ['p1', 'p2', 'p3', 'p4'],
      botLockMs: {},
    });
    expect(isPayloadWithinLimit(studyPayload, true)).toBe(true);
  });
});

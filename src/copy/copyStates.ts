// Pemisah angka ribuan format Indonesia: 1250 menjadi "1.250".
const formatNumber = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Gabungan nama gaya Indonesia: "A", "A dan B", "A, B, dan C".
const joinNames = (names: readonly string[]): string =>
  names.length <= 1
    ? (names[0] ?? '')
    : names.length === 2
      ? `${names[0]} dan ${names[1]}`
      : `${names.slice(0, -1).join(', ')}, dan ${names[names.length - 1]}`;

// Daftar kode galat; urutannya menjadi sumber tipe ErrorCode dan dipakai uji kelengkapan.
export const ERROR_CODES = [
  'ROOM_FULL',
  'ROOM_LOCKED',
  'ROOM_NOT_FOUND',
  'ROOM_STARTED',
  'KICKED',
  'NOT_HOST',
  'NOT_MEMBER',
  'RATE_LIMITED',
  'INVALID_CODE',
  'INVALID_NAME',
  'INVALID_SETTINGS',
  'NOT_ENOUGH_QUESTIONS',
  'NOT_ENOUGH_PLAYERS',
  'NOT_ALL_READY',
  'ALREADY_ANSWERED',
  'ROUND_CLOSED',
  'NOT_YOUR_TURN',
  'GUESS_BEFORE_ANSWER',
  'UNAUTHORIZED',
  'NETWORK_OFFLINE',
  'AUTH_CANCELLED',
  'AUTH_FAILED',
  'PERMISSION_DENIED',
  'SERVER_ERROR',
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

export const COPY_STATES = {
  // Layar Profil (P1) dan Edit Profil (P2).
  profile: {
    title: 'Profil',
    memberSince: (month: string) => `Main sejak ${month}`,
    editButton: 'Edit Profil',
    stats: { match: 'Match', win: 'Win', synergy: 'Kekompakan' },
    topPartnerTitle: 'Paling sering main bareng',
    topPartnerMatches: (n: number) => `${n} Match`,
    favoriteModesTitle: 'Mode favorit kamu',
    modePlays: (n: number) => `${n} kali`,
    galleryLink: 'Gallery',
    galleryCount: (n: number) => `${n} gambar`,
    historyLink: 'Riwayat main',
    historyCount: (n: number) => `${n} Match`,
    settingsLink: 'Pengaturan',
    signOut: 'Keluar',
    edit: {
      title: 'Edit Profil',
      avatarNote: 'Avatar dibuat dari inisial nama. Foto Google kamu nggak dipakai.',
      nameLabel: 'Nama tampilan',
      nameHint: 'Nama ini yang dilihat pemain lain di Room.',
      counter: (len: number, max: number) => `${len}/${max}`,
      tooLong: (over: number) => `Kepanjangan ${over} huruf. Nama maksimal 20 karakter ya`,
      empty: 'Namanya diisi dulu ya',
      saveFailed: 'Belum kesimpen. Coba lagi ya',
      avatarColorLabel: 'Warna avatar',
      save: 'Simpan',
      cancel: 'Batal',
    },
  },

  // Layar Pengaturan (P3); kartu pasang PWA dihapus sesuai OQ-02.
  settings: {
    title: 'Pengaturan',
    displaySection: 'Tampilan',
    liteMode: {
      label: 'Lite Mode',
      description: 'Matiin confetti dan animasi biar lancar di HP kamu',
      options: { auto: 'Auto', on: 'On', off: 'Off' },
    },
    mascotMotion: {
      label: 'Maskot bergerak',
      description: 'Kuvi kedip dan goyang dikit',
      options: { on: 'On', off: 'Off' },
    },
    playSection: 'Saat main',
    haptics: {
      label: 'Getar pas Locked in!',
      description: 'HP getar pendek tiap jawaban dikunci',
      options: { on: 'On', off: 'Off' },
    },
    confirmClear: {
      label: 'Tanya dulu sebelum Clear',
      description: 'Biar gambar di Doodle Date nggak kehapus nggak sengaja',
      options: { on: 'On', off: 'Off' },
    },
    accountSection: 'Akun dan data',
    signOut: 'Keluar',
    deleteAllDrawings: 'Hapus semua gambar di Gallery',
    deleteAccount: 'Hapus akun',
    version: (v: string) => `Kuvka versi ${v} · masih eksperimen`,
  },

  // Layar memuat saat server lambat (N1).
  loading: {
    title: 'Lagi nyiapin game kamu…',
    body: 'Server-nya baru bangun tidur. Biasanya nggak sampai 1 menit, jangan ditutup dulu ya.',
  },

  // Login batal atau gagal (N2).
  auth: {
    title: 'Login-nya belum berhasil',
    body: 'Kayaknya kamu batal milih akun Google, atau koneksinya sempat putus. Akun kamu aman kok.',
    retry: 'Coba Masuk Lagi',
    codeLabel: (code: string) => `Kode: ${code}`,
  },

  // Layar luring (N3).
  offline: {
    title: 'Kamu lagi offline',
    body: 'Kuvka butuh internet untuk main. Cek Wi-Fi atau paket data kamu dulu ya.',
    retry: 'Coba Lagi',
    autoRecover: 'Halaman ini kebuka otomatis begitu kamu online lagi.',
  },

  // Spanduk koneksi putus saat main (N4).
  reconnect: {
    banner: 'Koneksi terputus. Reconnecting…',
    attempt: (n: number, seconds: number) => `Percobaan ke-${n}, coba lagi dalam ${seconds} detik`,
    reassureTitle: 'Tenang, game-nya tetap jalan',
    reassureBody:
      'Begitu nyambung lagi, kamu lanjut dari round yang lagi aktif. Round yang kelewat dihitung 0 pts.',
    leave: 'Keluar dari Room',
  },

  // Pesan gagal gabung Room (N12) lengkap dengan langkah berikutnya.
  joinErrors: {
    notFound: { title: 'Room nggak ketemu, cek lagi kodenya', hint: null },
    full: {
      title: 'Room-nya udah penuh',
      hint: 'Minta Host bikin Room baru, atau tunggu ada yang keluar',
    },
    locked: {
      title: 'Room-nya lagi dikunci',
      hint: 'Host nyalain Lock Room. Minta dibukain dulu ya',
    },
    started: {
      title: 'Game-nya udah mulai',
      hint: 'Tunggu sampai selesai, baru bisa join lagi',
    },
    kicked: { title: 'Kamu di-kick dari Room', hint: 'Host ngeluarin kamu dari lobi' },
    rateLimited: {
      title: 'Pelan-pelan ya',
      hint: 'Kebanyakan nyoba kode. Coba lagi 1 menit lagi',
    },
    capacity: (current: number, max: number) => `${current}/${max}`,
    codeLabel: 'Kode Room',
    joinButton: 'Gabung Room',
  },

  // Daftar periksa lobi saat Mulai Game belum bisa dipakai (N5).
  lobbyBlocked: {
    title: 'Belum bisa mulai nih',
    startButton: 'Mulai Game',
    playerCount: (allowed: string, current: number) =>
      `Mode ini butuh ${allowed} pemain. Sekarang ada ${current}`,
    notReady: (names: readonly string[]) => `${joinNames(names)} belum Ready`,
    away: (names: readonly string[]) => `${joinNames(names)} lagi away`,
    notEnoughQuestions: (available: number, needed: number) =>
      `Soalnya cuma ${available}, padahal butuh ${needed}. Kurangi jumlah Rounds`,
    needsHost: 'Cuma Host yang bisa mulai game',
  },

  // Spanduk lobi saat Bot dikeluarkan karena ganti mode (N5).
  botRemoved: {
    banner: 'Bot nggak bisa ikut di mode ini',
    withNames: (names: readonly string[]) =>
      `Bot nggak bisa ikut di mode ini. ${joinNames(names)} keluar dari Room.`,
    dismiss: 'Tutup',
  },

  // Alasan pilihan Room Settings terkunci (N6).
  settingsBlocked: {
    modeHeaderForCount: (count: number) => `Room kamu isi ${count} pemain`,
    needsFour: 'Butuh 4 pemain',
    needsTwoOrFour: '2 atau 4 pemain',
    modeSummary: (mode: string, allowed: string) =>
      `${mode} butuh ${allowed} pemain. Pilih mode lain atau ajak 1 teman lagi`,
    tooManyRounds: (available: number, suggested: number) =>
      `Soalnya cuma ${available}. Pilih ${suggested} aja`,
    unusedSettings: (names: readonly string[]) => `${joinNames(names)} nggak dipakai di mode ini`,
    fixFirst: (n: number) => `Beresin ${n} hal yang ditandai merah dulu ya`,
    save: 'Simpan',
  },

  // Waktu habis tanpa jawaban (N7).
  timeUp: {
    banner: "Time's Up!",
    body: 'Kamu belum sempat jawab. Round ini 0 pts, gas di next round!',
    correctAnswer: 'Jawaban bener',
  },

  // Pasangan atau lawan terputus (N8); jeda 30 detik sebelum game selesai.
  partnerAway: {
    graceSeconds: 30,
    title: (name: string) => `${name} lagi away`,
    status: 'Ditahan',
    body: (name: string) => `Koneksinya putus. Game ditahan dulu sambil nunggu ${name} balik.`,
    countdown: (seconds: number) => `Nunggu ${seconds} detik lagi`,
    ifNotBack: (name: string) =>
      `Kalau ${name} nggak balik, game selesai dan skor sejauh ini tetap kesimpen.`,
    hostChanged: (name: string) => `${name} sekarang jadi Host`,
    allLeft: 'Yah, lawannya pada keluar. Game selesai',
    leave: 'Keluar dari Room',
  },

  // Keadaan kosong Gallery dan riwayat (N9).
  emptyStates: {
    gallery: {
      title: 'Belum ada gambar',
      body: 'Yuk main Doodle Date dulu. Gambar kamu dan pasangan bakal nongol di sini.',
      cta: 'Buat Room',
    },
    history: {
      title: 'Belum pernah main',
      body: 'Gas bikin Room pertama kamu',
      cta: 'Buat Room',
    },
  },

  // Dialog konfirmasi; primary 'safe' berarti aksi aman jadi tombol utama.
  confirmations: {
    deleteDrawing: {
      title: 'Hapus gambar ini?',
      body: (drawingName: string, partnerName: string) =>
        `Gambar "${drawingName}" kamu bakal hilang dari Gallery dan nggak bisa dibalikin. Gambar ${partnerName} tetap ada.`,
      safe: 'Nggak Jadi',
      destructive: 'Ya, Hapus',
      primary: 'safe',
    },
    deleteAllDrawings: {
      title: 'Hapus semua gambar?',
      body: (count: number) =>
        `${count} gambar kamu bakal hilang dari Gallery dan nggak bisa dibalikin. Gambar pemain lain tetap ada.`,
      safe: 'Nggak Jadi',
      destructive: 'Ya, Hapus',
      primary: 'safe',
    },
    clearCanvas: {
      title: 'Kosongin gambar kamu?',
      body: 'Semua goresan kamu di kanvas ini bakal hilang.',
      safe: 'Nggak Jadi',
      destructive: 'Ya, Kosongin',
      primary: 'safe',
    },
    leaveGame: {
      title: 'Keluar dari game?',
      body: (round: number, score: number, partnerName: string) =>
        `Game-nya lagi jalan di Round ${round}. Kalau kamu keluar, skor ${formatNumber(score)} pts kamu nggak dihitung dan ${partnerName} lanjut tanpa kamu.`,
      hostNote: (nextHost: string) =>
        `Kamu Host di Room ini. Kalau keluar, ${nextHost} yang jadi Host.`,
      backButtonNote: 'Dialog ini juga muncul pas tombol kembali HP ditekan saat main.',
      safe: 'Lanjut Main',
      destructive: 'Ya, Keluar',
      primary: 'safe',
    },
    deleteAccount: {
      title: 'Hapus Akun',
      warning: 'Ini nggak bisa dibatalin',
      body: 'Setelah dihapus, akun kamu hilang permanen dari Kuvka.',
      willDeleteTitle: 'Yang ikut kehapus',
      willDeleteProfile: (name: string) => `Profil dan nama tampilan: ${name}`,
      willDeleteGallery: (count: number) => `Gambar di Gallery: ${count} gambar`,
      willDeleteStats: (matches: number) => `Skor dan statistik: ${matches} Match`,
      remainsTitle: 'Yang tetap ada',
      remainsBody:
        'Gambar dan riwayat milik pemain lain. Nama kamu di riwayat mereka berubah jadi "Pemain".',
      typePrompt: 'Ketik HAPUS buat lanjut',
      typeKeyword: 'HAPUS',
      typeHint: 'Tombol hapus baru aktif kalau ketikannya pas.',
      safe: 'Nggak Jadi',
      destructive: 'Hapus Akun Permanen',
      primary: 'safe',
    },
  },

  // Galat server dan halaman tak ditemukan (N11).
  serverError: {
    title: 'Ups, ada yang salah',
    body: 'Ini salah di sisi kami, bukan kamu. Coba lagi sebentar lagi ya.',
    retry: 'Coba Lagi',
    home: 'Balik ke Home',
    codeLabel: (code: string) => `Kode: ${code}`,
    notFoundTitle: 'Halamannya nggak ketemu',
  },

  // Izin simpan gambar ke galeri HP (W9).
  permissions: {
    savePrompt: {
      title: 'Simpan gambar ke galeri HP?',
      body: 'Kuvka butuh izin buat nambahin gambar ke galeri kamu. Kuvka nggak bisa lihat foto lain yang ada di sana.',
      allow: 'Izinkan dan Simpan',
      later: 'Nanti Aja',
    },
    denied: 'Izinnya belum nyala. Buka Pengaturan HP buat nyalain',
    openSettings: 'Buka Pengaturan',
  },

  // Soal Study Case: waktu baca, kunci jawaban, dan penenang di mode pasangan.
  studyCase: {
    chip: 'Study Case',
    questionStyle: {
      label: 'Question Style',
      options: { quick: 'Quick', studyCase: 'Study Case', mixed: 'Mixed' },
    },
    readFirst: 'Baca dulu ya',
    answersOpenIn: (seconds: number) => `Jawaban kebuka dalam ${seconds} detik`,
    timerNotRunning: 'Waktu belum jalan',
    thenYouHave: (seconds: number) => `Abis itu kamu punya ${seconds} detik buat jawab`,
    lockAnswer: 'Kunci Jawaban',
    hold: 'Tahan dulu',
    holdSeconds: (seconds: number) => `Tahan dulu (${seconds})`,
    noWrongAnswer: 'Nggak ada jawaban yang salah',
    noWrongAnswerLong: 'Nggak ada jawaban yang salah. Yang dinilai cuma seberapa pas tebakan kamu.',
    seriousNote: 'Soalnya agak serius',
    scrollHint: 'Geser buat lihat semua',
    differentAnswersTitle: 'Jawaban kalian beda, dan itu nggak apa-apa',
    differentAnswersBody:
      'Kalian saling paham walau pilihannya nggak sama. Seru buat diobrolin abis main.',
    expandStory: 'Lihat cerita lengkap',
    collapseStory: 'Tutup cerita',
    sceneThemeLabel: 'Gambar ini:',
    stillAlive: (n: number) => `${n} pemain masih bertahan`,
    yourTurn: 'Giliran kamu!',
  },

  // Peta kode galat server ke kalimat yang tampil di layar.
  errorCodeToCopy: {
    ROOM_FULL: 'Room-nya udah penuh',
    ROOM_LOCKED: 'Room-nya lagi dikunci',
    ROOM_NOT_FOUND: 'Room nggak ketemu, cek lagi kodenya',
    ROOM_STARTED: 'Game-nya udah mulai',
    KICKED: 'Kamu di-kick dari Room',
    NOT_HOST: 'Cuma Host yang bisa ngatur ini',
    NOT_MEMBER: 'Kamu belum ada di Room ini. Coba gabung lagi pakai kodenya',
    RATE_LIMITED: 'Pelan-pelan ya. Coba lagi 1 menit lagi',
    INVALID_CODE: 'Kodenya belum pas. Kode Room itu 6 karakter',
    INVALID_NAME: 'Nama maksimal 20 karakter ya',
    INVALID_SETTINGS: 'Pengaturannya belum cocok. Cek lagi yang ditandai merah',
    NOT_ENOUGH_QUESTIONS: 'Soalnya belum cukup. Kurangi jumlah Rounds atau ganti Category',
    NOT_ENOUGH_PLAYERS: 'Pemainnya belum cukup buat mode ini',
    NOT_ALL_READY: 'Masih ada yang belum Ready',
    ALREADY_ANSWERED: 'Jawaban kamu udah kekunci',
    ROUND_CLOSED: 'Round-nya udah selesai. Lanjut di next round ya',
    NOT_YOUR_TURN: 'Belum giliran kamu. Tunggu sebentar ya',
    GUESS_BEFORE_ANSWER: 'Jawab soalnya dulu, baru tebak jawaban pasangan',
    UNAUTHORIZED: 'Sesi kamu habis. Masuk lagi ya',
    NETWORK_OFFLINE: 'Kamu lagi offline. Cek Wi-Fi atau paket data kamu dulu ya',
    AUTH_CANCELLED: 'Login-nya belum berhasil. Akun kamu aman kok',
    AUTH_FAILED: 'Login-nya belum berhasil. Coba masuk lagi ya',
    PERMISSION_DENIED: 'Izinnya belum nyala. Buka Pengaturan HP buat nyalain',
    SERVER_ERROR: 'Ups, ada yang salah. Ini di sisi kami, coba lagi sebentar lagi ya',
  } satisfies Record<ErrorCode, string>,

  // Label pembaca layar; fungsi untuk teks dinamis.
  accessibility: {
    backButton: 'Kembali',
    closeButton: 'Tutup',
    copyCode: (code: string) => `Salin kode Room ${code}`,
    timerBar: (seconds: number) => `Sisa waktu ${seconds} detik`,
    readingTimer: (seconds: number) => `Waktu baca, jawaban kebuka dalam ${seconds} detik`,
    lockedIn: 'Jawaban sudah dikunci, Locked in',
    waitingOthers: (answered: number, total: number) =>
      `${answered} dari ${total} pemain sudah jawab`,
    lives: (n: number, total: number) => `Nyawa tersisa ${n} dari ${total}`,
    questionCard: (story: string | null, question: string) =>
      story === null ? question : `${story}. ${question}`,
    answerOption: (letter: string, text: string, selected: boolean) =>
      `Pilihan ${letter}: ${text}${selected ? ', terpilih' : ''}`,
    playerIndicator: (name: string, status: string) => `${name}, ${status}`,
    statusReady: 'Ready',
    statusNotReady: 'Belum Ready',
    statusAway: 'Away',
    statusLocked: 'Locked in',
    brushSize: (label: string) => `Ukuran kuas ${label}`,
    colorSwatch: (name: string, selected: boolean) =>
      `Warna ${name}${selected ? ', terpilih' : ''}`,
    undo: 'Undo, batalkan goresan terakhir',
    clear: 'Clear, kosongkan kanvas',
    done: 'Done, selesai menggambar',
    avatarColor: (name: string, selected: boolean) =>
      `Warna avatar ${name}${selected ? ', terpilih' : ''}`,
    nameCounter: (len: number, max: number) => `${len} dari ${max} karakter`,
    errorAlert: (message: string) => `Galat: ${message}`,
  },

  // Toast singkat setelah aksi berhasil.
  toasts: {
    codeCopied: 'Kode udah kesalin',
    drawingSaved: 'Gambar kamu udah kesimpen',
    settingsSaved: 'Pengaturan udah kesimpen',
    profileSaved: 'Profil udah kesimpen',
    drawingDeleted: 'Gambarnya udah kehapus',
    allDrawingsDeleted: 'Semua gambar udah kehapus',
  },
} as const;

export type CopyStates = typeof COPY_STATES;

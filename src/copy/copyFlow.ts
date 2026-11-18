// Teks alur utama Kuvka: login sampai riwayat. Teks galat, dialog, Study Case, dan profil ada di copyStates.ts.
export const COPY_FLOW = {
  // Identitas merek dan sapaan maskot.
  brand: {
    name: 'Kuvka',
    slogan: 'Play together, makin kompak.',
    mascot: 'Kuvi',
    mascotPartner: 'Kavi',
    loading: 'Lagi nyiapin game kamu…',
    shapeBuddyBotLabel: 'BOT',
  },

  // Layar login: sapaan dan satu tombol masuk.
  login: {
    greeting: 'Hai, yuk main!',
    buttons: {
      signInGoogle: 'Masuk dengan Google',
    },
  },

  // Beranda: sapaan, kode room, statistik, Gallery, dan riwayat singkat.
  home: {
    greeting: (name: string): string => `Hai, ${name}!`,
    question: 'Mau main apa hari ini?',
    inviteTitle: 'Ajak pasangan kamu',
    inviteSubtitle: 'main bareng',
    joinPrompt: 'Punya kode dari teman?',
    roomCodePlaceholder: 'Masukkan kode room',
    statMatch: 'Match',
    statWin: 'Win',
    statDrawing: 'Gambar',
    galleryTitle: 'Gallery',
    gallerySummary: (count: number): string => `${count} gambar dari Doodle Date`,
    recentTitle: 'Terakhir main',
    recentItem: (date: string, partner: string): string => `${date} · bareng ${partner}`,
    buttons: {
      createRoom: 'Buat Room',
      joinRoom: 'Gabung Room',
      openGallery: 'Gallery',
    },
  },

  // Lobi: kode room, slot pemain, tim, status Ready, dan ringkasan pengaturan.
  lobby: {
    title: 'Room',
    roomCodeLabel: 'Kode Room',
    host: 'Host',
    ready: 'Ready',
    notReady: 'Belum Ready',
    bot: 'BOT',
    teamA: 'Team A',
    teamB: 'Team B',
    addBotHint: 'atau tunggu teman join',
    settingsSummary: (category: string, rounds: number, seconds: number): string =>
      `${category} · ${rounds} Rounds · ${seconds} detik`,
    slotsSummary: (filled: number, total: number): string => `${filled} dari ${total} slot terisi.`,
    allReady: 'Semua udah Ready!',
    seriousNote: 'Soalnya agak serius',
    botNotAllowed: 'Bot nggak bisa ikut di mode ini',
    buttons: {
      copyCode: 'Salin Kode',
      invite: 'Ajak Teman',
      toggleReady: 'Ready',
      cancelReady: 'Belum Ready',
      start: 'Mulai Game',
      openSettings: 'Room Settings',
      addBot: 'Tambah Bot',
      kick: 'Keluarkan',
    },
  },

  // Menunggu pemain lain: pasangan join atau host mulai.
  waiting: {
    partnerJoin: 'Nunggu pasangan kamu join…',
    hostStart: 'Nunggu host mulai game ya',
    playersAnswered: (answered: number, total: number): string =>
      `${answered} dari ${total} pemain udah jawab`,
    partnerPicking: (name: string): string => `Nunggu ${name} milih.`,
  },

  // Room Settings: label setiap setting, pilihan, nama mode, kategori, dan syarat mode.
  roomSettings: {
    title: 'Room Settings',
    readOnlyHint: 'Cuma host yang bisa ubah pengaturan',
    labels: {
      gameMode: 'Game Mode',
      category: 'Category',
      rounds: 'Rounds',
      roundTime: 'Round Time',
      answerTime: 'Answer Time',
      questionStyle: 'Question Style',
      difficulty: 'Difficulty',
      lives: 'Lives',
      bots: 'Bots',
      botLevel: 'Bot Level',
      lockRoom: 'Lock Room',
    },
    lockRoomHint: 'Pemain baru nggak bisa join',
    seconds: (value: number): string => `${value} detik`,
    botCount: (value: number): string => `${value} Bot`,
    livesCount: (value: number): string => `${value} Lives`,
    modes: {
      speedBattle: 'Speed Battle',
      knowYourPartner: 'Know Your Partner',
      heartToHeart: 'Heart to Heart',
      thisOrThat: 'This or That',
      survival: 'Survival',
      tagTeam: 'Tag Team',
      doodleDate: 'Doodle Date',
      arcadeRush: 'Arcade Rush',
    },
    categories: {
      generalKnowledge: 'General Knowledge',
      general: 'General',
      guessTheCountry: 'Guess the Country',
      country: 'Country',
      relationship: 'Relationship',
      partnersFamily: "Partner's Family",
      dailyVibes: 'Daily Vibes',
      dateAndTravel: 'Date & Travel',
      animals: 'Animals',
      plants: 'Plants',
      objects: 'Objects',
      heartCatch: 'Heart Catch',
      mixed: 'Mixed',
    },
    questionStyles: {
      quick: 'Quick',
      studyCase: 'Study Case',
      mixed: 'Mixed',
    },
    levels: {
      easy: 'Easy',
      medium: 'Medium',
      normal: 'Normal',
      hard: 'Hard',
      mixed: 'Mixed',
    },
    toggle: {
      on: 'On',
      off: 'Off',
    },
    modeRequirements: {
      speedBattle: '2 sampai 4 pemain · Bot boleh · Solo, atau tim bila 4 pemain',
      knowYourPartner: '2 atau 4 pemain · Tanpa Bot · Main berpasangan',
      heartToHeart: '2 atau 4 pemain · Tanpa Bot · Main berpasangan',
      thisOrThat: '2 atau 4 pemain · Tanpa Bot · Main berpasangan',
      survival: '2 sampai 4 pemain · Bot boleh · Main sendiri-sendiri',
      tagTeam: 'Tepat 4 pemain · Bot boleh · Dua tim',
      doodleDate: '2 atau 4 pemain · Tanpa Bot · Tanpa skor',
      arcadeRush: '2 sampai 4 pemain · Bot boleh · Solo, atau tim bila 4 pemain',
    },
    buttons: {
      save: 'Simpan',
    },
  },

  // Hitung mundur sebelum ronde pertama dan petunjuk singkat tiap mode.
  countdown: {
    getReady: 'Get Ready!',
    steps: ['3', '2', '1'],
    go: 'Go!',
    modeSummary: (category: string, rounds: number): string => `${category} · ${rounds} Rounds`,
    speedBattleHint: 'Jawab secepat mungkin. Makin cepet, makin gede poinnya.',
  },

  // Teks umum satu ronde: nomor ronde, skor, dan penanda sudah mengunci.
  round: {
    label: (n: number, total: number): string => `Round ${n}/${total}`,
    score: 'Score',
    points: (value: number): string => `${formatNumber(value)} pts`,
    gainedPoints: (value: number): string => `+${formatNumber(value)} pts`,
    match: 'Match',
    matchCount: (count: number): string => `${count} Match`,
    lockedIn: 'Locked in!',
    playerLockedIn: (name: string): string => `${name} Locked in!`,
    yourChoice: 'Pilihan kamu',
    you: 'Kamu',
    nextRoundSoon: 'Next round bentar lagi…',
    nextRoundStarting: 'Next round mulai sebentar lagi…',
    buttons: {
      viewFinal: 'Lihat hasil akhir',
    },
  },

  // Teks khusus tiap mode: judul, petunjuk, dan label tombol.
  modes: {
    speedBattle: {
      title: 'Speed Battle',
      hint: 'Jawab secepat mungkin. Makin cepet, makin gede poinnya.',
    },
    survival: {
      title: 'Survival',
      lives: 'Lives',
      livesCount: (count: number): string => `${count} Lives`,
      survivors: 'Yang masih bertahan',
      eliminated: 'Yah, kamu out!',
      eliminatedOther: (name: string): string => `${name} out!`,
      lastStanding: 'Last One Standing',
      lostLife: (remaining: number): string =>
        `Lives kamu berkurang satu. Masih ada ${remaining}, semangat!`,
      spectating: 'Kamu nonton sampai game selesai',
    },
    tagTeam: {
      title: 'Tag Team',
      yourTurn: 'Giliran kamu!',
      partnerTurn: 'Giliran pasangan',
      partnerAnswering: (name: string): string => `${name} lagi jawab. Kamu main di next round ya`,
      teamLine: (teamName: string, first: string, second: string): string =>
        `${teamName} · ${first} dan ${second}`,
      teamLineWithYou: (teamName: string, partner: string): string =>
        `${teamName} · kamu dan ${partner}`,
      playingNow: 'Yang main sekarang',
      versus: 'lawan',
    },
    knowYourPartner: {
      title: 'Know Your Partner',
      guesserRole: 'Kamu yang nebak',
      subjectRole: 'Kamu yang ditebak',
      partnerAnswering: (name: string): string =>
        `${name} lagi jawab soal yang sama tentang dirinya`,
      match: "It's a Match!",
      noMatch: 'Belum match, coba lagi di next round',
      matchExplain:
        'Jawaban yang sama bikin kalian dapet 100 pts. Next round gantian, kamu yang ditebak.',
    },
    heartToHeart: {
      title: 'Heart to Heart',
      step1Title: 'Jawaban Kamu',
      step2Title: 'Tebak Jawaban Pasangan',
      step: (current: number, total: number): string => `Step ${current}/${total}`,
      step1Locked: 'Jawaban Kamu udah dikunci',
      yourChoice: 'Pilihan kamu',
      partnerGuess: (name: string): string => `Tebakan ${name}`,
      yourGuess: 'Tebakan kamu',
      partnerChoice: (name: string): string => `Pilihan ${name}`,
      aboutYou: 'Tentang kamu',
      aboutPartner: (name: string): string => `Tentang ${name}`,
      matchFor: (name: string, points: number): string => `Match · ${name} +${points}`,
      noMatch: 'Belum match',
      halfMatch: 'Satu dari dua tebakan kalian pas',
      itsAMatch: "It's a Match!",
      perfectSync: 'Perfect Sync!',
      syncedSoFar: 'Kekompakan sejauh ini',
      buttons: {
        lockAnswer: 'Kunci Pilihan',
        lockGuess: 'Kunci Tebakan',
      },
    },
    thisOrThat: {
      title: 'This or That',
      prompt: 'Pilih yang paling kamu banget',
      or: 'or',
      waitingPartner: (name: string): string =>
        `Nunggu ${name} milih. Kalau sama, kalian dapet 100 pts`,
    },
    doodleDate: {
      title: 'Doodle Date',
      drawThis: 'Gambar ini:',
      saved: 'Kesimpen',
      theme: 'Temanya',
      yourDrawing: 'Gambar kamu',
      partnerDrawing: (name: string): string => `Gambar ${name}`,
      reactPrompt: (name: string): string => `Kasih reaksi buat gambar ${name}`,
      partnerReaction: (name: string, reaction: string): string => `${name}: ${reaction}`,
      reactions: {
        cute: 'Cute!',
        lol: 'LOL',
        masterpiece: 'Masterpiece',
      },
      buttons: {
        done: 'Done',
        undo: 'Undo',
        clear: 'Clear',
        saveDrawing: 'Simpan Gambar',
      },
      drawingSaved: 'Gambar kamu udah kesimpen',
      galleryTitle: 'Our Gallery',
    },
    arcadeRush: {
      title: 'Arcade Rush',
      gameName: 'Heart Catch',
      score: 'Score',
      combo: (multiplier: number): string => `Combo x${multiplier}`,
      hint: 'Geser buat nangkep hati',
      brokenHeart: (value: number): string => `Hati retak −${value}`,
      newHighScore: 'New High Score!',
    },
  },

  // Hasil ronde dan hasil akhir: jawaban, klasemen, pemenang, dan kekompakan.
  results: {
    correct: 'Yes, bener!',
    wrong: 'Oops, belum tepat',
    correctAnswer: 'Jawaban bener',
    answeredIn: (seconds: string): string => `Kamu jawab dalam ${seconds} detik`,
    standingsTitle: 'Klasemen sementara',
    standingCorrect: (seconds: string): string => `Bener · ${seconds} dtk`,
    standingWrong: (answer: string): string => `Belum tepat · ${answer}`,
    pointsGained: (value: number): string => `+${value}`,
    winner: 'Winner',
    teamWins: (team: string): string => `${team} menang!`,
    playerWins: (name: string): string => `${name} menang!`,
    draw: 'Seri nih!',
    finalScore: (value: number): string => `${formatNumber(value)} pts`,
    botSuffix: '(BOT)',
    pairNames: (first: string, second: string): string => `${first} dan ${second}`,
    pairNamesWithBot: (first: string, second: string): string => `${first} dan ${second} (BOT)`,
    stats: {
      correctAnswers: 'Jawaban bener',
      correctRatio: (correct: number, total: number): string => `${correct}/${total}`,
      averageTime: 'Rata-rata jawab',
      averageSeconds: (seconds: string): string => `${seconds} dtk`,
      longestStreak: 'Streak terpanjang',
      streak: (count: number): string => `${count}x`,
    },
    syncRate: (percent: number): string => `Kalian ${percent}% kompak!`,
    syncRateShort: (percent: number): string => `${percent}% kompak`,
    rankLabel: (rank: number): string => `Peringkat ${rank}`,
    buttons: {
      playAgain: 'Main Lagi',
      backHome: 'Balik ke Home',
    },
  },

  // Gallery: gambar Doodle Date bersama pasangan.
  gallery: {
    title: 'Gallery',
    count: (count: number): string => `${count} gambar`,
    itemMeta: (date: string, category: string): string => `${date} · ${category}`,
    you: 'Kamu',
    buttons: {
      loadMore: 'Lihat gambar lainnya',
      save: 'Simpan Gambar',
      remove: 'Hapus',
    },
  },

  // Onboarding tiga slide dengan tombol lewati dan lanjut.
  onboarding: {
    slides: [
      {
        title: 'Bikin Room, ajak pasangan',
        body: 'Bikin Room, ajak pasangan atau teman lewat kode.',
      },
      {
        title: 'Pilih mode',
        body: 'Pilih mode: adu cepat, tebak pasangan, gambar, atau arcade.',
      },
      {
        title: 'Seberapa kenal kamu sama pasangan?',
        body: 'Jawab soal yang sama bareng-bareng. Kalau tebakan kalian pas, kalian dapet poin.',
      },
    ],
    sampleQuestion: 'Date ideal versi kamu?',
    sampleOptions: ['Kulineran', 'Staycation'],
    samplePartnerQuestion: (name: string): string => `Date ideal versi ${name}?`,
    maxPlayers: 'Main sampai 4 orang, bisa tambah Bot kalau kurang',
    buttons: {
      skip: 'Lewati',
      next: 'Lanjut',
    },
  },

  // Persetujuan privasi W2: data yang disimpan, yang tidak diambil, dan kendali pemain.
  privacyConsent: {
    title: 'Sebelum mulai, kenalan dulu sama aturan datanya',
    intro: 'Kuvka cuma nyimpen yang dibutuhin buat main. Ini rinciannya.',
    items: [
      {
        title: 'Nama depan dari akun Google',
        body: 'Buat nama tampilan. Bisa kamu ganti kapan aja',
      },
      {
        title: 'Skor, riwayat main, dan gambar kamu',
        body: 'Cuma keliatan sama orang yang satu Room',
      },
      {
        title: 'Jawaban soal hubungan',
        body: 'Rinciannya cuma dikirim ke pasangan kamu',
      },
    ],
    notCollectedTitle: 'Yang nggak diambil',
    notCollectedBody: 'Foto profil Google, kontak, lokasi, dan isi galeri HP',
    controlTitle: 'Kamu pegang kendali',
    controlBody:
      'Hapus gambar atau akun kapan aja lewat Pengaturan. Room selalu privat, nggak ada chat, dan nggak ada lawan acak.',
    agreePrefix: 'Aku udah baca dan setuju sama',
    agreeJoiner: 'dan',
    privacyPolicyLink: 'Kebijakan Privasi',
    termsLink: 'Ketentuan Main',
    buttons: {
      accept: 'Setuju dan Lanjut',
      decline: 'Nggak dulu, keluar',
    },
  },

  // Cara main W3: syarat pemain dan langkah tiap mode.
  howToPlay: {
    title: 'Cara main',
    playersLine: (players: string): string => `${players} pemain`,
    noBots: 'Tanpa Bot',
    botsAllowed: 'Bot boleh',
    duration: (minutes: number): string => `Sekitar ${minutes} menit`,
    stepNumber: (n: number): string => `${n}`,
    modes: {
      speedBattle: {
        players: '2 sampai 4 pemain',
        bots: true,
        minutes: 5,
        steps: [
          { title: 'Baca soalnya', body: 'Semua pemain dapet soal dan 4 pilihan yang sama.' },
          {
            title: 'Jawab secepat mungkin',
            body: 'Jawaban nggak bisa diubah. Makin cepet, makin gede poinnya.',
          },
          { title: 'Lihat klasemen', body: 'Skor tertinggi di akhir game jadi pemenang.' },
        ],
      },
      knowYourPartner: {
        players: '2 atau 4 pemain',
        bots: false,
        minutes: 5,
        steps: [
          {
            title: 'Satu orang jadi subjek',
            body: 'Subjek jawab soal tentang dirinya. Perannya gantian tiap ronde.',
          },
          { title: 'Pasangan nebak', body: 'Pasangan nebak jawaban subjek buat soal yang sama.' },
          { title: 'Cocokin jawabannya', body: 'Jawaban yang sama bikin kalian dapet 100 pts.' },
        ],
      },
      heartToHeart: {
        players: '2 atau 4 pemain',
        bots: false,
        minutes: 5,
        steps: [
          {
            title: 'Jawab tentang diri kamu',
            body: 'Contoh: "Kalau lagi kangen, kamu biasanya ngapain?"',
          },
          {
            title: 'Tebak jawaban pasangan',
            body: 'Pasangan kamu juga nebak jawaban kamu',
          },
          {
            title: 'Lihat siapa yang paling kenal',
            body: 'Tebakan pas dapet 100 pts',
          },
        ],
        bonusTitle: 'Perfect Sync!',
        bonusBody: 'Kalau dua-duanya pas, masing-masing dapet bonus 50 pts',
        privacyNote: 'Jawaban kalian cuma keliatan berdua. Pasangan lain cuma lihat skornya.',
      },
      thisOrThat: {
        players: '2 atau 4 pemain',
        bots: false,
        minutes: 5,
        steps: [
          { title: 'Lihat dua pilihan', body: 'Contoh: Pantai atau Gunung.' },
          { title: 'Pilih yang kamu banget', body: 'Kamu dan pasangan milih bareng-bareng.' },
          { title: 'Cari yang sama', body: 'Pilihan yang sama dapet 100 pts.' },
        ],
      },
      survival: {
        players: '2 sampai 4 pemain',
        bots: true,
        minutes: 8,
        steps: [
          { title: 'Mulai dengan Lives', body: 'Tiap pemain punya Lives sesuai pengaturan Room.' },
          { title: 'Jawab dengan benar', body: 'Jawaban salah atau kosong ngurangin satu Lives.' },
          { title: 'Jadi yang terakhir', body: 'Pemain yang masih bertahan jadi pemenang.' },
        ],
      },
      tagTeam: {
        players: 'Tepat 4 pemain',
        bots: true,
        minutes: 8,
        steps: [
          { title: 'Dua tim, dua orang', body: 'Team A lawan Team B, masing-masing berdua.' },
          { title: 'Gantian jawab', body: 'Tiap ronde cuma satu orang per tim yang jawab.' },
          { title: 'Gabung skor tim', body: 'Skor kalian berdua dijumlah buat tim.' },
        ],
      },
      doodleDate: {
        players: '2 atau 4 pemain',
        bots: false,
        minutes: 10,
        steps: [
          { title: 'Dapet satu tema', body: 'Semua pemain dapet tema gambar yang sama.' },
          {
            title: 'Gambar di kanvas',
            body: 'Kamu nggak bisa lihat gambar pasangan selama nggambar.',
          },
          {
            title: 'Kasih reaksi',
            body: 'Lihat hasilnya bareng, lalu pilih Cute!, LOL, atau Masterpiece.',
          },
        ],
      },
      arcadeRush: {
        players: '2 sampai 4 pemain',
        bots: true,
        minutes: 5,
        steps: [
          { title: 'Geser keranjang', body: 'Geser ke kiri dan kanan pakai satu jempol.' },
          { title: 'Tangkap hati', body: 'Hati merah muda +10, hati emas +50, hati retak −20.' },
          { title: 'Jaga Combo', body: 'Tiap 5 tangkapan beruntun naikin pengali skor.' },
        ],
      },
    },
    buttons: {
      understood: 'Oke, Ngerti',
    },
  },

  // Riwayat main W6: ringkasan, filter, kelompok waktu, dan baris pertandingan.
  history: {
    title: 'Riwayat Main',
    totalMatches: (count: number): string => `${count} Match`,
    filters: {
      all: 'Semua',
      withPartner: 'Bareng pasangan',
      quiz: 'Kuis',
      arcade: 'Arcade',
    },
    groups: {
      thisWeek: 'Minggu ini',
      lastWeek: 'Minggu lalu',
    },
    rowMeta: (date: string, names: string): string => `${date} · ${names}`,
    namesList: (names: readonly string[]): string => names.join(', '),
    win: 'Win',
    drawingCount: (count: number): string => `${count} gambar`,
    buttons: {
      loadOlder: 'Lihat lebih lama',
    },
  },
} as const;

// Format angka Indonesia: titik sebagai pemisah ribuan.
function formatNumber(value: number): string {
  return String(Math.trunc(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export type CopyFlow = typeof COPY_FLOW;

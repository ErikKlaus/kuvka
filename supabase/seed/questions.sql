-- Seed bank soal lengkap Kuvka untuk seluruh 9 kategori (540 soal, idempoten per soal).

-- Seed 120 soal kategori KEYED (General Knowledge & Guess the Country) idempoten per soal.

-- Pastikan kategori KEYED tersedia sebelum memasukkan soal.
insert into public.categories (slug, name, mode_group)
values
  ('general-knowledge', 'General Knowledge', 'KEYED'),
  ('guess-the-country', 'Guess the Country', 'KEYED')
on conflict (slug) do nothing;

-- Seed 60 soal General Knowledge (30 Quick + 30 Study Case, seimbang Easy/Medium/Hard).
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'general-knowledge';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK: EASY (10 soal)
      ('EASY', 'QUICK', null::text, 'Planet terdekat dari Matahari?', 'Merkurius', 'Venus', 'Mars', 'Bumi'),
      ('EASY', 'QUICK', null::text, 'Alat musik angklung berasal dari provinsi mana?', 'Jawa Barat', 'Bali', 'Aceh', 'Papua'),
      ('EASY', 'QUICK', null::text, 'Hewan apa yang dikenal sebagai mamalia laut terbesar?', 'Paus biru', 'Hiu putih', 'Lumba-lumba', 'Singa laut'),
      ('EASY', 'QUICK', null::text, 'Makanan rendang khas berasal dari daerah mana?', 'Sumatra Barat', 'Jawa Tengah', 'Kalimantan Barat', 'Sulawesi Selatan'),
      ('EASY', 'QUICK', null::text, 'Berapa jumlah bulan dalam satu tahun kalender Masehi?', '12 bulan', '10 bulan', '11 bulan', '14 bulan'),
      ('EASY', 'QUICK', null::text, 'Hewan pemakan tumbuhan disebut apa?', 'Herbivora', 'Karnivora', 'Omnivora', 'Insektivora'),
      ('EASY', 'QUICK', null::text, 'Tumbuhan membuat makanannya sendiri lewat proses apa?', 'Fotosintesis', 'Respirasi', 'Fermentasi', 'Evaporasi'),
      ('EASY', 'QUICK', null::text, 'Tari Kecak yang terkenal berasal dari pulau mana?', 'Bali', 'Lombok', 'Sumatra', 'Sulawesi'),
      ('EASY', 'QUICK', null::text, 'Mata uang resmi negara Indonesia adalah?', 'Rupiah', 'Ringgit', 'Baht', 'Dolar'),
      ('EASY', 'QUICK', null::text, 'Organ tubuh manusia yang memompa darah adalah?', 'Jantung', 'Paru-paru', 'Lambung', 'Ginjal'),

      -- QUICK: MEDIUM (10 soal)
      ('MEDIUM', 'QUICK', null::text, 'Candi Borobudur ada di provinsi mana?', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali'),
      ('MEDIUM', 'QUICK', null::text, 'Gas apa yang paling banyak di atmosfer Bumi?', 'Nitrogen', 'Oksigen', 'Karbon dioksida', 'Argon'),
      ('MEDIUM', 'QUICK', null::text, 'Pulau terbesar di Indonesia berdasarkan luasnya adalah?', 'Kalimantan', 'Sumatra', 'Sulawesi', 'Jawa'),
      ('MEDIUM', 'QUICK', null::text, 'Siapa penulis novel legendaris Laskar Pelangi?', 'Andrea Hirata', 'Tere Liye', 'Dee Lestari', 'Pramoedya'),
      ('MEDIUM', 'QUICK', null::text, 'Satuan internasional untuk gaya adalah?', 'Newton', 'Joule', 'Watt', 'Pascal'),
      ('MEDIUM', 'QUICK', null::text, 'Danau vulkanik terbesar di Indonesia adalah?', 'Danau Toba', 'Danau Singkarak', 'Danau Poso', 'Danau Sentani'),
      ('MEDIUM', 'QUICK', null::text, 'Komodo secara alami hidup di provinsi mana?', 'Nusa Tenggara Timur', 'Nusa Tenggara Barat', 'Maluku Utara', 'Sulawesi Tengah'),
      ('MEDIUM', 'QUICK', null::text, 'Planet terbesar di tata surya kita adalah?', 'Jupiter', 'Saturnus', 'Neptunus', 'Uranus'),
      ('MEDIUM', 'QUICK', null::text, 'Logam cair pada suhu ruang yang dipakai di termometer lama?', 'Raksa', 'Timah', 'Perak', 'Tembaga'),
      ('MEDIUM', 'QUICK', null::text, 'Bahasa pemrograman web yang berjalan langsung di browser?', 'JavaScript', 'Cobol', 'Fortran', 'Assembly'),

      -- QUICK: HARD (10 soal)
      ('HARD', 'QUICK', null::text, 'Unsur kimia dengan simbol Au adalah?', 'Emas', 'Perak', 'Aluminium', 'Tembaga'),
      ('HARD', 'QUICK', null::text, 'Gunung tertinggi di Pulau Jawa adalah?', 'Semeru', 'Slamet', 'Merapi', 'Sumbing'),
      ('HARD', 'QUICK', null::text, 'Vitamin apa yang berperan penting dalam pembekuan darah?', 'Vitamin K', 'Vitamin A', 'Vitamin C', 'Vitamin D'),
      ('HARD', 'QUICK', null::text, 'Berapa jumlah tulang pada tubuh manusia dewasa?', '206 tulang', '186 tulang', '226 tulang', '246 tulang'),
      ('HARD', 'QUICK', null::text, 'Lapisan atmosfer tempat terjadinya awan dan hujan disebut?', 'Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'),
      ('HARD', 'QUICK', null::text, 'Selat yang memisahkan Pulau Jawa dan Pulau Sumatra adalah?', 'Selat Sunda', 'Selat Bali', 'Selat Malaka', 'Selat Makassar'),
      ('HARD', 'QUICK', null::text, 'Titik puncak tertinggi di Indonesia adalah?', 'Puncak Jaya', 'Gunung Kerinci', 'Gunung Rinjani', 'Gunung Latimojong'),
      ('HARD', 'QUICK', null::text, 'Bagian sel yang berfungsi menghasilkan energi disebut?', 'Mitokondria', 'Ribosom', 'Lisosom', 'Vakuola'),
      ('HARD', 'QUICK', null::text, 'Skala yang dipakai untuk mengukur tingkat keasaman larutan?', 'Skala pH', 'Skala Richter', 'Skala Kelvin', 'Skala Mohs'),
      ('HARD', 'QUICK', null::text, 'Kerajaan maritim besar di Sumatra pada abad ke-7 adalah?', 'Sriwijaya', 'Majapahit', 'Singasari', 'Tarumanegara'),

      -- STUDY_CASE: EASY (10 soal — Daily Life, Money Smart, Work & Study, Health Basics)
      ('EASY', 'STUDY_CASE',
        'Kamu lagi masak mie rebus saat kemah di puncak gunung, tapi airnya cepat mendidih sementara mie terasa lebih lama matang dari biasanya.',
        'Apa penyebab utama kejadian saat memasak di gunung itu?',
        'Tekanan udara lebih rendah membuat titik didih air ikut turun',
        'Api kompor otomatis berubah menjadi lebih dingin saat di gunung',
        'Air pegunungan mengandung mineral yang menghambat panas api',
        'Panci logam menyerap seluruh panas sebelum air bisa mendidih'),
      ('EASY', 'STUDY_CASE',
        'Gaji bulanan baru masuk rekening pagi ini. Kamu ingin mulai nabung rutin tanpa sering lupa atau kepakai buat jajan impulsif di tengah bulan.',
        'Kebiasaan keuangan paling praktis yang bisa langsung kamu lakukan?',
        'Sisihkan dana tabungan di awal bulan segera setelah gaji masuk',
        'Tunggu sampai akhir bulan lalu tabung sisa uang yang masih ada',
        'Simpan semua uang tunai di dompet agar terasa lebih aman selalu',
        'Belanja semua keinginan dulu supaya tidak kepikiran saat bekerja'),
      ('EASY', 'STUDY_CASE',
        'Besok pagi ada ujian penting, dan sekarang sudah pukul sebelas malam. Kamu baru baca setengah materi dan mata mulai terasa sangat berat.',
        'Pilihan paling bijak agar hasil belajarmu tetap optimal besok?',
        'Tidur cukup dulu lalu ulangi poin inti singkat saat bangun pagi',
        'Begadang penuh sampai subuh tanpa istirahat agar semua terhafal',
        'Minum tiga gelas kopi kental sekaligus supaya mata terus melek',
        'Tutup buku lalu main gim sampai pagi supaya tidak merasa stres'),
      ('EASY', 'STUDY_CASE',
        'Setelah olahraga lari santai selama empat puluh menit di siang hari, tubuhmu banyak berkeringat dan tenggorokan terasa kering sekali.',
        'Minuman paling tepat untuk mengganti cairan tubuhmu saat itu?',
        'Minum air putih secukupnya secara bertahap untuk rehidrasi tubuh',
        'Minum soda dingin bergula tinggi agar energi cepat balik penuh',
        'Langsung minum kopi hitam panas supaya keringat cepat berhenti',
        'Tahan haus selama dua jam agar berat badan turun lebih cepat'),
      ('EASY', 'STUDY_CASE',
        'Di minimarket, detergen merek sama dijual dalam dua kemasan: 500 ml seharga Rp15.000 dan 1 liter seharga Rp26.000. Keduanya sering kamu pakai.',
        'Kalau ingin hemat per mililiter, kemasan mana yang lebih untung?',
        'Kemasan 1 liter karena harga per 500 ml hanya Rp13.000 saja',
        'Kemasan 500 ml karena total bayar di kasir terlihat lebih kecil',
        'Keduanya sama persis harganya jika dihitung per liter pemakaian',
        'Kemasan 500 ml karena isinya lebih kental daripada kemasan besar'),
      ('EASY', 'STUDY_CASE',
        'Kamu habis memotong daging ayam mentah di talenan kayu, lalu ingin langsung memotong buah segar untuk salad makan siang di dapur yang sama.',
        'Langkah kebersihan dapur yang paling aman kamu lakukan dulu?',
        'Cuci bersih talenan dan pisau dengan sabun atau pakai talenan lain',
        'Lap talenan memakai tisu kering saja lalu langsung potong buah',
        'Bilas sekilas dengan air dingin tanpa sabun supaya tetap cepat',
        'Balik sisi talenan tanpa dicuci agar tidak membuang banyak air'),
      ('EASY', 'STUDY_CASE',
        'Tugas kelompok kuliah harus dikumpulkan lima hari lagi. Anggota tim mulai bingung siapa mengerjakan bagian apa dan tenggatnya terasa mepet.',
        'Langkah pertama yang paling membantu tim agar tugas cepat jalan?',
        'Bagi tugas jadi bagian jelas lengkap dengan penanggung jawabnya',
        'Tunggu sampai malam sebelum tenggat agar semua kerja lebih serius',
        'Biarkan satu orang mengerjakan semuanya supaya hasilnya seragam',
        'Buat grup chat baru setiap hari tanpa mencatat pembagian tugas'),
      ('EASY', 'STUDY_CASE',
        'Kamu bekerja di depan laptop hampir delapan jam sehari dan belakangan leher serta mata sering terasa pegal di sore hari.',
        'Kebiasaan sederhana apa yang efektif mengurangi pegal saat kerja?',
        'Atur posisi layar sejajar mata dan istirahatkan mata tiap 20 menit',
        'Dekatkan wajah sedekat mungkin ke layar agar tulisan lebih jelas',
        'Redupkan lampu ruangan sampai gelap total lalu naikkan kecerahan',
        'Kerja terus tanpa jeda berdiri supaya pekerjaan selesai lebih awal'),
      ('EASY', 'STUDY_CASE',
        'Kamu menerima pesan dari nomor tidak dikenal yang mengaku dari bank dan meminta kode OTP masuk di SMS demi keamanan rekeningmu.',
        'Tindakan paling aman saat menghadapi pesan seperti ini?',
        'Jangan pernah bagikan kode OTP dan langsung blokir nomor tersebut',
        'Kirim kode OTP secepatnya agar rekening tidak diblokir pihak bank',
        'Balas pesan dengan foto KTP untuk memastikan identitas pemilik akun',
        'Klik tautan yang dikirim lalu masukkan PIN agar data terverifikasi'),
      ('EASY', 'STUDY_CASE',
        'Sore hari kamu ingin menyeduh teh hangat dan bingung memilih antara mencuci tangan sebelum makan atau cukup pakai tisu basah wangi.',
        'Cara terbaik membersihkan tangan dari kotoran sebelum makan adalah?',
        'Cuci tangan pakai sabun dan air mengalir minimal dua puluh detik',
        'Usap telapak tangan sebentar dengan tisu kering agar tidak basah',
        'Bilas ujung jari saja dengan air keran tanpa perlu memakai sabun',
        'Semprot parfum ke tangan supaya kuman hilang dan berbau harum'),

      -- STUDY_CASE: MEDIUM (10 soal — Daily Life, Money Smart, Work & Study, Health Basics)
      ('MEDIUM', 'STUDY_CASE',
        'Kamu punya dua target keuangan: menabung dana darurat karena belum punya cadangan sama sekali, dan beli gadget baru yang sebenarnya belum mendesak.',
        'Prioritas keuangan yang lebih sehat untuk kondisi tersebut?',
        'Bangun dana darurat dulu agar aman saat ada pengeluaran tak terduga',
        'Beli gadget baru lewat cicilan penuh lalu sisanya baru ditabung',
        'Habiskan tabungan untuk promo gadget karena diskon tidak datang lagi',
        'Pinjam uang teman dulu untuk gadget lalu bayar bulan depan saja'),
      ('MEDIUM', 'STUDY_CASE',
        'Saat belajar bahasa baru, kamu punya total tiga jam dalam seminggu. Kamu ragu antara belajar 30 menit tiap hari atau tiga jam sekaligus hari Minggu.',
        'Pola belajar mana yang lebih efektif untuk daya ingat jangka panjang?',
        'Belajar 30 menit tiap hari karena pengulangan berkala kuatkan memori',
        'Belajar tiga jam sekaligus hari Minggu agar otak tidak sering terputus',
        'Membaca kamus dari awal sampai akhir sekali duduk tanpa latihan',
        'Menghafal daftar kata hanya saat malam sebelum ingin dipakai bicara'),
      ('MEDIUM', 'STUDY_CASE',
        'Dua gelas air panas diletakkan di meja ruangan: satu gelas keramik putih tebal dan satu gelas kaca bening dengan ketebalan sama persis.',
        'Gelas mana yang umumnya mempertahankan panas air sedikit lebih lama?',
        'Gelas keramik putih karena laju radiasi panasnya cenderung lebih rendah',
        'Gelas kaca bening karena kaca memantulkan seratus persen energi panas',
        'Keduanya selalu dingin bersamaan tanpa dipengaruhi jenis bahan gelas',
        'Gelas kaca bening karena warna bening menahan uap air di dalamnya'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu memasak sepanci sup ayam untuk makan malam dan masih tersisa banyak. Kamu ingin menyimpannya di kulkas agar aman dimakan besok.',
        'Cara penyimpanan makanan sisa yang paling tepat untuk keamanan pangan?',
        'Dinginkan sebentar lalu simpan di wadah tertutup dalam kulkas di bawah 2 jam',
        'Biarkan sup di atas kompor semalaman lalu baru masukkan kulkas pagi',
        'Masukkan panci masih mendidih langsung ke freezer tanpa tutup sama sekali',
        'Hangatkan sebentar lalu simpan di lemari dapur suhu ruang sampai besok'),
      ('MEDIUM', 'STUDY_CASE',
        'Setiap bulan pengeluaran kecil seperti kopi kekinian dan biaya ongkir terasa ringan, tapi di akhir bulan saldo rekening selalu menipis drastis.',
        'Cara paling efektif untuk mengendalikan kebocoran pengeluaran harian ini?',
        'Catat semua pengeluaran dan tetapkan batas anggaran khusus jajan bulanan',
        'Hapus aplikasi perbankan dari ponsel agar tidak stres melihat saldo',
        'Tarik seluruh gaji jadi uang tunai lalu simpan di saku celana harian',
        'Berhenti makan siang sama sekali supaya jatah jajan kopi tetap aman'),
      ('MEDIUM', 'STUDY_CASE',
        'Di rapat kerja, rekan tim menyampaikan ide yang menurutmu punya celah teknis cukup besar dan bisa bikin jadwal proyek molor.',
        'Cara menyampaikan masukan yang paling konstruktif dalam diskusi tim?',
        'Apresiasi idenya dulu lalu jelaskan celah teknis beserta opsi solusi',
        'Potong pembicaraannya langsung dan bilang idenya tidak masuk akal',
        'Diam saja selama rapat lalu keluhkan idenya di belakang ke orang lain',
        'Setujui semua tanpa catatan lalu biarkan proyek bermasalah sendiri'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu sedang menjalani rutinitas tidur yang berantakan karena sering scroll ponsel sampai larut malam di kamar yang gelap.',
        'Perubahan kebiasaan malam apa yang paling membantu kualitas tidurmu?',
        'Kurangi paparan layar satu jam sebelum tidur dan jaga jam tidur tetap',
        'Nyalakan lampu kamar terang benderang sampai mata lelah sendiri',
        'Olahraga intensitas berat tepat lima menit sebelum naik ke kasur',
        'Makan porsi besar berlemak tepat sebelum tidur agar cepat mengantuk'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu diminta memilih antara bunga tabungan 6 persen per tahun dengan bunga majemuk bulanan atau bunga sederhana tahunan untuk dana yang sama.',
        'Mengapa skema bunga majemuk memberi hasil lebih besar seiring waktu?',
        'Bunga yang sudah didapat ikut menghasilkan bunga lagi di periode berikut',
        'Bank otomatis menggandakan setoran awal nasabah setiap akhir bulan',
        'Bunga majemuk membebaskan nasabah dari semua biaya administrasi bank',
        'Bunga sederhana hanya berlaku jika saldo di bawah satu juta rupiah'),
      ('MEDIUM', 'STUDY_CASE',
        'Saat mengerjakan laporan penting, notifikasi chat dan media sosial terus berbunyi setiap beberapa menit sehingga fokusmu selalu buyar.',
        'Strategi kerja fokus mana yang paling terbukti membantu menyelesaikan tugas?',
        'Aktifkan mode senyap lalu kerja dalam blok waktu fokus dengan jeda singkat',
        'Buka semua aplikasi chat bersamaan agar bisa membalas sambil mengetik',
        'Pindah-pindah mengerjakan lima tugas berbeda setiap tiga menit sekali',
        'Tunda laporan sampai semua pesan grup selesai dibahas sampai tuntas'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu membeli sepatu lari baru dan mulai rutin olahraga tiga kali seminggu. Sebelum lari utama, kamu tergoda langsung lari cepat tanpa persiapan.',
        'Mengapa pemanasan ringan sebelum olahraga sangat dianjurkan?',
        'Meningkatkan aliran darah ke otot secara bertahap dan kurangi risiko cedera',
        'Membuat tubuh langsung kelelahan agar durasi olahraga lebih singkat',
        'Menghentikan produksi keringat sehingga baju tetap kering saat lari',
        'Menggantikan kebutuhan minum air putih selama sesi olahraga berlangsung'),

      -- STUDY_CASE: HARD (10 soal — Daily Life, Money Smart, Work & Study, Health Basics)
      ('HARD', 'STUDY_CASE',
        'Sebuah kapal kargo dari baja yang beratnya puluhan ribu ton bisa mengapung tenang di laut, sementara baut baja kecil langsung tenggelam.',
        'Prinsip fisika apa yang menjelaskan mengapa kapal baja bisa mengapung?',
        'Gaya apung sebanding berat air yang dipindahkan bentuk lambung kapal',
        'Air laut mengandung garam yang hanya mampu mengangkat benda berukuran besar',
        'Baja pada lambung kapal dilapisi cat khusus yang menghilangkan gravitasi',
        'Tekanan udara di atas dek kapal mendorong seluruh lambung ke atas'),
      ('HARD', 'STUDY_CASE',
        'Kamu menaruh semua uang simpanan di celengan rumah selama lima tahun tanpa bunga, sementara harga bahan pokok naik sekitar empat persen tiap tahun.',
        'Apa dampak nyata yang terjadi pada uang simpananmu setelah lima tahun?',
        'Nominal rupiahnya tetap sama tetapi daya belinya turun tergerus inflasi',
        'Nilai uang otomatis ikut naik mengikuti harga bahan pokok di pasaran',
        'Uang tunai di rumah selalu aman dari inflasi karena tidak kena pajak',
        'Daya beli uang meningkat karena jumlah lembaran kertasnya tidak berkurang'),
      ('HARD', 'STUDY_CASE',
        'Kamu sudah bayar tiket konser yang tidak bisa di-refund, tapi di hari konser kamu kelelahan berat dan hujan deras bikin perjalanan tidak nyaman.',
        'Kesalahan berpikir apa jika kamu tetap memaksa pergi hanya demi uang tiket?',
        'Sunk cost fallacy karena membiarkan biaya hangus menentukan keputusan kini',
        'Confirmation bias karena hanya mencari berita cuaca yang menyenangkan',
        'Halo effect karena menilai kualitas konser dari harga tiketnya saja',
        'Placebo effect karena merasa lelahnya langsung hilang saat melihat tiket'),
      ('HARD', 'STUDY_CASE',
        'Kamu ingin mengamankan akun email utama yang terhubung ke perbankan dan media sosial agar tidak mudah dibobol meski satu situs lain bocor.',
        'Kombinasi pengamanan akun digital yang paling kuat untuk diterapkan?',
        'Gunakan kata sandi unik panjang berbeda tiap akun plus autentikasi dua faktor',
        'Pakai satu kata sandi rumit yang sama untuk semua akun agar tidak lupa',
        'Gunakan tanggal lahir sendiri dibalik agar mudah diingat tanpa dicatat',
        'Simpan semua kata sandi di catatan publik agar bisa dibuka dari mana saja'),
      ('HARD', 'STUDY_CASE',
        'Saat belajar materi ujian yang padat, temanmu hanya menyorot buku dengan stabilo warna-warni berulang kali tanpa pernah menguji dirinya sendiri.',
        'Teknik belajar mana yang secara riset jauh lebih efektif dibanding sekadar membaca ulang?',
        'Active recall dengan mencoba mengingat dan menjelaskan materi tanpa melihat buku',
        'Menyalin ulang seluruh isi bab kata per kata ke buku catatan baru',
        'Membaca teks sambil mendengarkan lirik lagu keras agar suasana ramai',
        'Mengganti warna stabilo tiap paragraf supaya halaman terlihat lebih rapi'),
      ('HARD', 'STUDY_CASE',
        'Dalam proyek tim lintas divisi, setiap orang sibuk bekerja tapi tenggat sering meleset karena ekspektasi hasil antar divisi ternyata berbeda.',
        'Praktik kerja apa yang paling efektif mencegah salah paham lintas divisi?',
        'Sepakati definisi hasil, tenggat, dan ringkasan tertulis yang diakses semua',
        'Biarkan tiap divisi bekerja terpisah total sampai hari peluncuran tiba',
        'Kirim pesan suara panjang tanpa ringkasan tertulis di grup besar tiap hari',
        'Tambahkan rapat dua jam setiap pagi tanpa agenda maupun notulen jelas'),
      ('HARD', 'STUDY_CASE',
        'Kamu membandingkan dua produk investasi: satu menjanjikan imbal hasil pasti dua puluh persen per bulan tanpa risiko sama sekali.',
        'Mengapa tawaran imbal hasil tetap setinggi itu tanpa risiko patut dicurigai?',
        'Prinsip keuangan menyebut imbal hasil tinggi selalu diiringi risiko tinggi',
        'Semua investasi resmi di dunia memang wajib memberi untung tetap bulanan',
        'Risiko hanya muncul pada investasi kecil di bawah satu juta rupiah',
        'Imbal hasil bulanan tinggi menandakan produknya dijamin tanpa rugi'),
      ('HARD', 'STUDY_CASE',
        'Kamu mencoba mengatur pola makan harian lebih seimbang agar energi stabil seharian dan tidak cepat mengantuk setelah makan siang.',
        'Komposisi makan siang seperti apa yang membantu gula darah lebih stabil?',
        'Padukan karbohidrat kompleks, protein, serat sayur, dan lemak sehat cukup',
        'Konsumsi minuman manis dan kue tepung saja agar energi cepat melonjak',
        'Lewatkan makan siang sepenuhnya lalu makan dua porsi besar tengah malam',
        'Makan nasi putih porsi ganda tanpa lauk protein maupun sayuran hijau'),
      ('HARD', 'STUDY_CASE',
        'Di kulkas rumahmu, bagian rak paling atas dan pintu kulkas ternyata memiliki kestabilan suhu yang berbeda saat pintu sering dibuka tutup.',
        'Mengapa susu segar lebih baik disimpan di rak dalam daripada di pintu kulkas?',
        'Suhu di pintu kulkas paling sering naik turun saat pintu dibuka tutup',
        'Pintu kulkas bersuhu terlalu beku sehingga susu langsung jadi es batu',
        'Rak bagian dalam tidak terkena cahaya sehingga susu berubah jadi keju',
        'Botol susu hanya bisa berdiri tegak jika ditaruh di rak paling belakang'),
      ('HARD', 'STUDY_CASE',
        'Saat meneliti informasi kesehatan atau sains dari media sosial, kamu menemukan unggahan viral dengan klaim luar biasa tanpa mencantumkan sumber.',
        'Langkah literasi informasi paling tepat sebelum kamu mempercayai atau menyebarkannya?',
        'Cek silang ke sumber tepercaya seperti lembaga resmi atau jurnal ilmiah',
        'Langsung bagikan ke grup keluarga karena jumlah tombol sukanya banyak',
        'Percaya saja selama desain grafis unggahannya terlihat rapi dan modern',
        'Anggap benar jika banyak komentar warganet yang ikut setuju di bawahnya')
    ) as t(difficulty, style, ctx, prompt, c1, c2, c3, c4)
  loop
    if not exists (
      select 1 from public.questions where category_id = v_cat and text = v_item.prompt
    ) then
      insert into public.questions (category_id, difficulty, style, context, text, is_active)
      values (v_cat, v_item.difficulty, v_item.style, v_item.ctx, v_item.prompt, false)
      returning id into v_q;

      insert into public.choices (question_id, position, text, is_correct) values
        (v_q, 1, v_item.c1, true),
        (v_q, 2, v_item.c2, false),
        (v_q, 3, v_item.c3, false),
        (v_q, 4, v_item.c4, false);

      update public.questions set is_active = true where id = v_q;
    end if;
  end loop;
end $$;

-- Seed 60 soal Guess the Country (30 Quick + 30 Study Case, seimbang Easy/Medium/Hard).
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'guess-the-country';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK: EASY (10 soal)
      ('EASY', 'QUICK', null::text, 'Ibu kota Jepang adalah?', 'Tokyo', 'Kyoto', 'Osaka', 'Nagoya'),
      ('EASY', 'QUICK', null::text, 'Menara Eiffel berada di negara mana?', 'Prancis', 'Italia', 'Spanyol', 'Belgia'),
      ('EASY', 'QUICK', null::text, 'Negara tetangga Indonesia di sebelah selatan adalah?', 'Australia', 'Thailand', 'Filipina', 'Vietnam'),
      ('EASY', 'QUICK', null::text, 'Ibu kota Korea Selatan adalah?', 'Seoul', 'Busan', 'Incheon', 'Daegu'),
      ('EASY', 'QUICK', null::text, 'Piramida Giza terletak di negara mana?', 'Mesir', 'Maroko', 'Turki', 'Yordania'),
      ('EASY', 'QUICK', null::text, 'Taj Mahal yang ikonik berada di negara mana?', 'India', 'Pakistan', 'Nepal', 'Sri Lanka'),
      ('EASY', 'QUICK', null::text, 'Koloseum Roma terletak di negara mana?', 'Italia', 'Yunani', 'Prancis', 'Portugal'),
      ('EASY', 'QUICK', null::text, 'Patung Liberty berdiri di negara mana?', 'Amerika Serikat', 'Kanada', 'Inggris', 'Australia'),
      ('EASY', 'QUICK', null::text, 'Ibu kota Malaysia adalah?', 'Kuala Lumpur', 'Penang', 'Johor Bahru', 'Kuching'),
      ('EASY', 'QUICK', null::text, 'Negara mana yang terkenal dengan Tembok Besar?', 'Tiongkok', 'Jepang', 'Mongolia', 'Korea Selatan'),

      -- QUICK: MEDIUM (10 soal)
      ('MEDIUM', 'QUICK', null::text, 'Negara mana yang berada di benua Afrika?', 'Kenya', 'Peru', 'Nepal', 'Fiji'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Kanada adalah?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal'),
      ('MEDIUM', 'QUICK', null::text, 'Negara mana yang terkenal dengan tulip dan kincir angin?', 'Belanda', 'Denmark', 'Austria', 'Swiss'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Thailand adalah?', 'Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya'),
      ('MEDIUM', 'QUICK', null::text, 'Machu Picchu berada di negara Amerika Selatan mana?', 'Peru', 'Cile', 'Brasil', 'Kolombia'),
      ('MEDIUM', 'QUICK', null::text, 'Sungai Amazon mengalir terutama melintasi negara mana?', 'Brasil', 'Argentina', 'Meksiko', 'Spanyol'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Vietnam adalah?', 'Hanoi', 'Ho Chi Minh', 'Da Nang', 'Hue'),
      ('MEDIUM', 'QUICK', null::text, 'Kuil Parthenon kuno berada di negara mana?', 'Yunani', 'Italia', 'Turki', 'Siprus'),
      ('MEDIUM', 'QUICK', null::text, 'Ibu kota Spanyol adalah?', 'Madrid', 'Barcelona', 'Sevilla', 'Valencia'),
      ('MEDIUM', 'QUICK', null::text, 'Negara mana yang terletak di benua Amerika Utara?', 'Meksiko', 'Kolombia', 'Peru', 'Uruguay'),

      -- QUICK: HARD (10 soal)
      ('HARD', 'QUICK', null::text, 'Ibu kota Australia adalah?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'),
      ('HARD', 'QUICK', null::text, 'Negara terkecil di dunia berdasarkan luas wilayah adalah?', 'Vatikan', 'Monako', 'San Marino', 'Liechtenstein'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Swiss secara de facto adalah?', 'Bern', 'Zurich', 'Jenewa', 'Basel'),
      ('HARD', 'QUICK', null::text, 'Negara mana yang wilayahnya berada di Asia sekaligus Eropa?', 'Turki', 'Yunani', 'Iran', 'Oman'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Selandia Baru adalah?', 'Wellington', 'Auckland', 'Christchurch', 'Queenstown'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Brasil adalah?', 'Brasilia', 'Rio de Janeiro', 'Sao Paulo', 'Salvador'),
      ('HARD', 'QUICK', null::text, 'Kota kuno Petra yang dipahat di tebing batu ada di mana?', 'Yordania', 'Mesir', 'Oman', 'Tunisia'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Islandia yang merupakan ibu kota paling utara?', 'Reykjavik', 'Oslo', 'Helsinki', 'Stockholm'),
      ('HARD', 'QUICK', null::text, 'Negara mana yang tidak memiliki garis pantai sama sekali?', 'Swiss', 'Portugal', 'Norwegia', 'Kroasia'),
      ('HARD', 'QUICK', null::text, 'Ibu kota Maroko adalah?', 'Rabat', 'Casablanca', 'Marrakesh', 'Tangier'),

      -- STUDY_CASE: EASY (10 soal — skenario travel & geografi)
      ('EASY', 'STUDY_CASE',
        'Kamu mendarat di negara Asia Timur yang terkenal dengan kereta cepat Shinkansen, bunga sakura tiap musim semi, dan hidangan sushi segar.',
        'Negara tujuan liburanmu kali ini adalah?',
        'Jepang di Asia Timur dengan ibu kota Tokyo dan kereta Shinkansen',
        'Korea Selatan di Asia Timur dengan ibu kota Seoul dan budaya K-Pop',
        'Tiongkok di Asia Timur dengan ibu kota Beijing dan Tembok Besar',
        'Thailand di Asia Tenggara dengan ibu kota Bangkok dan kuil emas'),
      ('EASY', 'STUDY_CASE',
        'Pasanganmu mengirim foto dirinya berdiri di depan menara miring di Pisa, lalu sore harinya naik perahu gondola menyusuri kanal kota Venesia.',
        'Di negara Eropa mana pasanganmu sedang berlibur?',
        'Italia di Eropa Selatan dengan kota bersejarah Pisa dan Venesia',
        'Spanyol di Eropa Selatan dengan arsitektur Barcelona dan Madrid',
        'Prancis di Eropa Barat dengan sungai Seine dan Menara Eiffel',
        'Jerman di Eropa Tengah dengan kastel tua dan jalur kereta cepat'),
      ('EASY', 'STUDY_CASE',
        'Kamu merencanakan perjalanan ke negara tempat Menara Eiffel berdiri, mencicipi croissant hangat di kafe pinggir jalan, dan berkunjung ke Museum Louvre.',
        'Negara mana yang menjadi tujuan perjalananmu itu?',
        'Prancis di Eropa Barat dengan ibu kota Paris dan Museum Louvre',
        'Belgia di Eropa Barat dengan kota Brussels dan cokelat praline',
        'Inggris di Eropa Barat dengan kota London dan menara jam Big Ben',
        'Belanda di Eropa Barat dengan kota Amsterdam dan kanal bersejarah'),
      ('EASY', 'STUDY_CASE',
        'Temanmu mengunggah foto memakai pakaian tradisional hanbok di depan Istana Gyeongbokgung, lalu malamnya jajan tteokbokki di pasar malam Myeongdong.',
        'Temanmu sedang berwisata di negara mana?',
        'Korea Selatan di Asia Timur dengan ibu kota Seoul dan budaya hanbok',
        'Jepang di Asia Timur dengan pakaian kimono dan kuil kayu di Kyoto',
        'Vietnam di Asia Tenggara dengan pakaian ao dai dan kota tua Hanoi',
        'Taiwan di Asia Timur dengan pasar malam Taipei dan menara tinggi'),
      ('EASY', 'STUDY_CASE',
        'Dalam tur sejarah, pemandu membawamu menyusuri Sungai Nil yang legendaris lalu menyaksikan deretan piramida megah dan patung Sphinx di dekat Kairo.',
        'Negara mana yang sedang kamu kunjungi dalam tur itu?',
        'Mesir di Afrika Utara dengan ibu kota Kairo dan Piramida Giza',
        'Maroko di Afrika Utara dengan pasar tradisional dan Gurun Sahara',
        'Yordania di Timur Tengah dengan situs tebing batu kuno di Petra',
        'Tunisia di Afrika Utara dengan pantai Mediterania dan kota Tunis'),
      ('EASY', 'STUDY_CASE',
        'Kamu melihat brosur wisata berisi foto bangunan marmer putih megah Taj Mahal di Agra, pasar rempah warna-warni, serta festival cahaya Diwali.',
        'Negara Asia Selatan mana yang digambarkan brosur tersebut?',
        'India di Asia Selatan dengan monumen Taj Mahal di kota Agra',
        'Nepal di Asia Selatan dengan jalur pendakian pegunungan Himalaya',
        'Sri Lanka di Asia Selatan dengan perkebunan teh dan pulau tropis',
        'Bangladesh di Asia Selatan dengan delta sungai luas dan kota Dhaka'),
      ('EASY', 'STUDY_CASE',
        'Saat jalan-jalan sore, kamu naik bus tingkat merah ikonik, menyeberangi Jembatan Tower Bridge, dan mendengar dentang jam raksasa Big Ben.',
        'Kamu sedang berada di negara bagian Eropa mana?',
        'Inggris di Britania Raya dengan ibu kota London dan Sungai Thames',
        'Irlandia di Eropa Barat dengan ibu kota Dublin dan tebing hijau',
        'Skotlandia di utara dengan kastel Edinburgh dan dataran tinggi',
        'Belanda di Eropa Barat dengan jalur sepeda dan kota pelabuhan'),
      ('EASY', 'STUDY_CASE',
        'Kamu menonton siaran langsung karnaval penuh warna di Rio de Janeiro dengan patung raksasa di puncak bukit Corcovado dan irama musik samba.',
        'Negara Amerika Selatan mana yang menjadi tuan rumah karnaval itu?',
        'Brasil di Amerika Selatan dengan bahasa Portugis dan musik samba',
        'Argentina di Amerika Selatan dengan tarian tango di Buenos Aires',
        'Kolombia di Amerika Selatan dengan kota Bogota dan kopi pegunungan',
        'Meksiko di Amerika Utara dengan budaya mariachi dan piramida Maya'),
      ('EASY', 'STUDY_CASE',
        'Untuk liburan singkat dari Indonesia, kamu terbang ke negara tetangga ASEAN untuk mencicipi pad thai, tom yum, dan mengunjungi kuil Wat Arun di tepi sungai.',
        'Negara Asia Tenggara mana yang kamu datangi?',
        'Thailand di Asia Tenggara dengan ibu kota Bangkok dan kuil Wat Arun',
        'Vietnam di Asia Tenggara dengan hidangan pho dan Teluk Ha Long',
        'Kamboja di Asia Tenggara dengan kompleks kuil kuno Angkor Wat',
        'Malaysia di Asia Tenggara dengan Menara Petronas di Kuala Lumpur'),
      ('EASY', 'STUDY_CASE',
        'Kamu berkunjung ke benua tetangga Indonesia di selatan, melihat gedung Opera House berbentuk layar putih di Sydney, serta bertemu kanguru dan koala.',
        'Negara mana yang sedang kamu kunjungi tersebut?',
        'Australia di Oseania dengan satwa khas kanguru dan kota Sydney',
        'Selandia Baru di Oseania dengan pegunungan salju dan burung kiwi',
        'Afrika Selatan di ujung Afrika dengan satwa savana dan Cape Town',
        'Kanada di Amerika Utara dengan hutan pinus luas dan beruang kutub'),

      -- STUDY_CASE: MEDIUM (10 soal — skenario travel & geografi)
      ('MEDIUM', 'STUDY_CASE',
        'Temanmu mengirim kartu pos berisi foto pegunungan Alpen bersalju, cokelat susu, jam tangan presisi, dan bendera merah dengan palang putih di tengah.',
        'Negara Eropa mana yang tergambar di kartu pos itu?',
        'Swiss di Eropa Tengah dengan pegunungan Alpen dan cokelat susu',
        'Austria di Eropa Tengah dengan musik klasik Wina dan pegunungan',
        'Norwegia di Eropa Utara dengan fjord curam dan pelabuhan ikan',
        'Denmark di Eropa Utara dengan ibu kota Kopenhagen dan pulau datar'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu bersepeda santai menyusuri kanal kota tua, melewati deretan kincir angin klasik di Kinderdijk, serta hamparan ladang bunga tulip mekar di musim semi.',
        'Di negara Eropa Barat mana kamu sedang bersepeda?',
        'Belanda di Eropa Barat dengan kanal Amsterdam dan ladang tulip',
        'Belgia di Eropa Barat dengan kota abad pertengahan Bruges dan wafel',
        'Jerman di Eropa Tengah dengan lembah sungai Rhine dan desa kayu',
        'Luksemburg di Eropa Barat dengan lembah hijau dan benteng batu'),
      ('MEDIUM', 'STUDY_CASE',
        'Setelah menempuh perjalanan kereta melintasi pegunungan Andes, kamu tiba di kota kuno Cusco dan melanjutkan pendakian menuju reruntuhan Machu Picchu.',
        'Negara Amerika Selatan mana yang menjadi lokasi perjalananmu?',
        'Peru di Amerika Selatan dengan warisan peradaban Inca di Andes',
        'Cile di Amerika Selatan dengan Gurun Atacama dan garis pantai panjang',
        'Bolivia di Amerika Selatan dengan dataran garam luas Salar de Uyuni',
        'Ekuador di Amerika Selatan dengan garis khatulistiwa dan Galapagos'),
      ('MEDIUM', 'STUDY_CASE',
        'Foto liburanmu penuh bangunan dinding putih berkubah biru menghadap Laut Aegea di Santorini, ditambah kunjungan ke bukit Acropolis di ibu kota kuno.',
        'Negara Mediterania mana yang kamu abadikan di foto itu?',
        'Yunani di Eropa Selatan dengan ibu kota Athena dan pulau Santorini',
        'Kroasia di Eropa Selatan dengan kota bertembok Dubrovnik di pantai',
        'Siprus di Laut Mediterania dengan pantai berpasir dan situs kuno',
        'Malta di Laut Mediterania dengan kota benteng batu Valletta'),
      ('MEDIUM', 'STUDY_CASE',
        'Pagi hari kamu naik balon udara melayang di atas lembah batu unik Cappadocia, lalu keesokan harinya menyeberangi Selat Bosphorus di Istanbul.',
        'Negara lintas benua mana yang sedang kamu jelajahi?',
        'Turki yang wilayahnya membentang di Asia Barat dan Eropa Tenggara',
        'Yunani di semenanjung Balkan dengan ribuan pulau di Laut Aegea',
        'Georgia di kawasan Kaukasus dengan pegunungan tinggi dan lembah',
        'Mesir di Afrika Utara dengan Semenanjung Sinai dan Terusan Suez'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu mencicipi taco autentik di pasar tradisional, menyaksikan piramida bertingkat Chichen Itza warisan suku Maya, dan mendengar musik mariachi.',
        'Negara mana yang sedang kamu kunjungi saat itu?',
        'Meksiko di Amerika Utara dengan warisan suku Maya dan kota Cancun',
        'Spanyol di Eropa Selatan dengan hidangan paella dan tarian flamenco',
        'Peru di Amerika Selatan dengan situs Inca dan kuliner ceviche',
        'Guatemala di Amerika Tengah dengan hutan tropis dan situs Tikal'),
      ('MEDIUM', 'STUDY_CASE',
        'Perjalanan musim gugurmu dihiasi daun maple merah menyala, pemandangan air terjun raksasa Niagara di sisi utara, serta kota berbahasa Prancis dan Inggris.',
        'Negara luas di belahan utara mana yang sedang kamu datangi?',
        'Kanada di Amerika Utara dengan simbol daun maple dan ibu kota Ottawa',
        'Amerika Serikat di Amerika Utara dengan lima puluh negara bagian',
        'Finlandia di Eropa Utara dengan hutan taiga dan danau membeku',
        'Rusia di Eurasia utara dengan jalur kereta Trans-Siberia panjang'),
      ('MEDIUM', 'STUDY_CASE',
        'Kapal pesiarmu melaju pelan di antara tebing batu curam yang membelah teluk air laut bernama fjord, lalu berlabuh di utara demi melihat aurora borealis.',
        'Negara Skandinavia mana yang paling terkenal dengan lanskap fjord tersebut?',
        'Norwegia di Eropa Utara dengan garis pantai fjord dan ibu kota Oslo',
        'Swedia di Eropa Utara dengan kepulauan Stockholm dan hutan pinus',
        'Denmark di Eropa Utara dengan jembatan panjang dan pantai landai',
        'Estonia di Eropa Utara dengan kota tua Tallinn di tepi Laut Baltik'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu mengunjungi gereja megah Sagrada Familia karya Antoni Gaudi di Barcelona, lalu naik kereta cepat ke ibu kota untuk melihat Museum Prado.',
        'Negara di Semenanjung Iberia mana yang sedang kamu kunjungi?',
        'Spanyol di Eropa Selatan dengan kota Barcelona dan ibu kota Madrid',
        'Portugal di Eropa Selatan dengan kota Lisbon dan trem kuning klasik',
        'Italia di Eropa Selatan dengan kota Milan dan katedral Duomo',
        'Prancis di Eropa Barat dengan kota Lyon dan arsitektur Gotik'),
      ('MEDIUM', 'STUDY_CASE',
        'Kamu menyusuri perairan hijau zamrud yang dipenuhi ribuan pulau kapur menjulang di Teluk Ha Long, lalu menikmati semangkuk pho panas dan kopi telur.',
        'Negara Asia Tenggara mana yang kamu jelajahi?',
        'Vietnam di Asia Tenggara dengan Teluk Ha Long dan ibu kota Hanoi',
        'Thailand di Asia Tenggara dengan pantai Krabi dan pulau Phuket',
        'Filipina di Asia Tenggara dengan laguna Palawan dan ibu kota Manila',
        'Laos di Asia Tenggara dengan kota warisan Luang Prabang di gunung'),

      -- STUDY_CASE: HARD (10 soal — skenario travel & geografi)
      ('HARD', 'STUDY_CASE',
        'Sebuah negara pulau di Samudra Atlantik Utara memanfaatkan energi panas bumi secara luas, punya banyak geyser, gletser, serta ibu kota Reykjavik.',
        'Negara pulau di Atlantik Utara mana yang dimaksud?',
        'Islandia di Atlantik Utara dengan ibu kota Reykjavik dan geyser',
        'Irlandia di Atlantik Utara dengan ibu kota Dublin dan padang hijau',
        'Finlandia di Eropa Utara dengan ibu kota Helsinki dan ribuan danau',
        'Norwegia di Eropa Utara dengan ibu kota Oslo dan pantai fjord'),
      ('HARD', 'STUDY_CASE',
        'Kamu melakukan road trip melintasi dua pulau utama berhawa sejuk di Pasifik Selatan, mengunjungi desa bukit Hobbiton, dan melihat gletser di Pulau Selatan.',
        'Negara kepulauan di Oseania mana yang menjadi rute road tripmu?',
        'Selandia Baru di Oseania dengan ibu kota Wellington dan Pulau Selatan',
        'Australia di Oseania dengan Pulau Tasmania dan garis pantai timur',
        'Fiji di Oseania dengan gugusan pulau tropis dan terumbu karang',
        'Cile di Amerika Selatan dengan kawasan Patagonia di ujung selatan'),
      ('HARD', 'STUDY_CASE',
        'Setelah berjalan menyusuri celah tebing sempit bernama Siq, kamu terpukau melihat fasad bangunan kuno Al-Khazneh berwarna merah muda yang dipahat di batu.',
        'Di negara Timur Tengah mana situs bersejarah Petra itu berada?',
        'Yordania di Timur Tengah dengan ibu kota Amman dan situs kuno Petra',
        'Oman di Semenanjung Arab dengan benteng tua dan gurun pasir luas',
        'Mesir di Afrika Utara dengan kuil Luxor dan Lembah Para Raja',
        'Lebanon di Timur Tengah dengan reruntuhan Romawi di kota Baalbek'),
      ('HARD', 'STUDY_CASE',
        'Kamu menjelajahi lorong-lorong kota Chefchaouen yang seluruh dindingnya dicat biru cerah, lalu berkemah di tepi bukit pasir Sahara setelah singgah di Marrakesh.',
        'Negara di ujung barat laut Afrika mana yang sedang kamu kunjungi?',
        'Maroko di Afrika Utara dengan ibu kota Rabat dan kota biru Chefchaouen',
        'Tunisia di Afrika Utara dengan desa putih biru Sidi Bou Said di pantai',
        'Aljazair di Afrika Utara dengan ibu kota Aljir dan gurun luas Sahara',
        'Mesir di Afrika Utara dengan kota pesisir Alexandria di Mediterania'),
      ('HARD', 'STUDY_CASE',
        'Di kota berbukit tepi Samudra Atlantik, kamu naik trem kuning nomor 28 melewati gang sempit berubin keramik azulejo, lalu mencicipi pastel de nata hangat.',
        'Negara Eropa barat daya mana yang terkenal dengan kuliner dan trem itu?',
        'Portugal di Semenanjung Iberia dengan ibu kota Lisbon dan pastel de nata',
        'Spanyol di Semenanjung Iberia dengan kota Sevilla dan tarian flamenco',
        'Italia di Eropa Selatan dengan kota Napoli dan pantai Amalfi curam',
        'Prancis di Eropa Barat dengan kota Marseille di tepi Mediterania'),
      ('HARD', 'STUDY_CASE',
        'Negara Nordik ini dijuluki negeri seribu danau, sangat lekat dengan budaya sauna tradisional, dan memiliki desa resmi Santa Claus di kawasan Lapland.',
        'Negara Eropa Utara mana yang sesuai dengan ciri tersebut?',
        'Finlandia di Eropa Utara dengan ibu kota Helsinki dan budaya sauna',
        'Swedia di Eropa Utara dengan ibu kota Stockholm dan desain minimalis',
        'Islandia di Atlantik Utara dengan pemandian air panas Blue Lagoon',
        'Denmark di Eropa Utara dengan taman hiburan Tivoli di Kopenhagen'),
      ('HARD', 'STUDY_CASE',
        'Kamu memulai perjalanan dari kota pelabuhan yang lahirkan tarian tango, lalu terbang ke selatan melihat dinding es raksasa Gletser Perito Moreno di Patagonia.',
        'Negara Amerika Selatan mana yang mencakup rute tersebut?',
        'Argentina di Amerika Selatan dengan ibu kota Buenos Aires dan tango',
        'Uruguay di Amerika Selatan dengan ibu kota Montevideo di muara sungai',
        'Cile di Amerika Selatan dengan ibu kota Santiago di kaki Andes',
        'Brasil di Amerika Selatan dengan air terjun Iguazu di perbatasan'),
      ('HARD', 'STUDY_CASE',
        'Negara ini berbentuk sangat memanjang dari utara ke selatan di pesisir barat Amerika Selatan, menaungi Gurun Atacama yang super kering sekaligus Pulau Paskah.',
        'Negara mana di Amerika Selatan yang memiliki geografi unik tersebut?',
        'Cile di pesisir barat Amerika Selatan dengan ibu kota Santiago',
        'Peru di Amerika Selatan dengan garis pantai Pasifik dan Amazon',
        'Argentina di Amerika Selatan dengan padang rumput pampas luas',
        'Kolombia di Amerika Selatan yang menghadap Pasifik dan Karibia'),
      ('HARD', 'STUDY_CASE',
        'Kamu menonton konser orkestra klasik di gedung megah kota Wina, mengunjungi rumah kelahiran Mozart di Salzburg, dan menikmati pemandangan Alpen tanpa garis pantai.',
        'Negara terkurung daratan di Eropa Tengah mana yang kamu kunjungi?',
        'Austria di Eropa Tengah dengan ibu kota Wina dan warisan musik klasik',
        'Swiss di Eropa Tengah dengan kota Jenewa dan pegunungan Alpen barat',
        'Ceko di Eropa Tengah dengan ibu kota Praha dan jembatan tua batu',
        'Hungaria di Eropa Tengah dengan ibu kota Budapest di tepi Danube'),
      ('HARD', 'STUDY_CASE',
        'Dari ibu kota Nairobi yang unik karena punya taman nasional satwa liar tepat di pinggir kota, kamu melanjutkan safari melihat migrasi besar di Maasai Mara.',
        'Negara di Afrika Timur mana yang menjadi tujuan safarimu?',
        'Kenya di Afrika Timur dengan ibu kota Nairobi dan cagar Maasai Mara',
        'Tanzania di Afrika Timur dengan Gunung Kilimanjaro dan Serengeti',
        'Afrika Selatan di ujung selatan dengan Taman Nasional Kruger luas',
        'Botswana di Afrika Selatan dengan delta sungai pedalaman Okavango')
    ) as t(difficulty, style, ctx, prompt, c1, c2, c3, c4)
  loop
    if not exists (
      select 1 from public.questions where category_id = v_cat and text = v_item.prompt
    ) then
      insert into public.questions (category_id, difficulty, style, context, text, is_active)
      values (v_cat, v_item.difficulty, v_item.style, v_item.ctx, v_item.prompt, false)
      returning id into v_q;

      insert into public.choices (question_id, position, text, is_correct) values
        (v_q, 1, v_item.c1, true),
        (v_q, 2, v_item.c2, false),
        (v_q, 3, v_item.c3, false),
        (v_q, 4, v_item.c4, false);

      update public.questions set is_active = true where id = v_q;
    end if;
  end loop;
end $$;

-- Seed 120 soal PARTNER (Relationship & Partner's Family) untuk mode Know Your Partner dan Heart to Heart.

insert into public.categories (slug, name, mode_group)
values
  ('relationship', 'Relationship', 'PARTNER'),
  ('partners-family', 'Partner''s Family', 'PARTNER')
on conflict (slug) do nothing;

-- 1. Seed 60 soal Relationship (30 QUICK + 30 STUDY_CASE), idempoten per soal.
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'relationship';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- RELATIONSHIP: QUICK (30 soal)
      ('QUICK', null::text, 'Kalau lagi bad mood, {subject} paling butuh apa?', 'Dipeluk hangat', 'Ditemenin ngobrol', 'Dikasih me time dulu', 'Dibeliin makanan enak'),
      ('QUICK', null::text, 'Date ideal versi {subject} itu seperti apa?', 'Nonton film bareng', 'Kulineran tempat baru', 'Staycation santai', 'Jalan-jalan ke alam'),
      ('QUICK', null::text, 'Kalau lagi kangen banget, {subject} biasanya ngapain?', 'Chat duluan aja', 'Langsung telepon', 'Kirim meme lucu', 'Ajak ketemu dadakan'),
      ('QUICK', null::text, 'Hal kecil apa yang paling bikin {subject} seneng?', 'Dikabarin tanpa diminta', 'Dibawain camilan', 'Dipuji hal sederhana', 'Diajak jalan spontan'),
      ('QUICK', null::text, 'Kalau lagi beda pendapat, {subject} maunya gimana?', 'Langsung dibahas tenang', 'Tenangin diri dulu', 'Dipeluk dulu sebentar', 'Ditulis pelan lewat chat'),
      ('QUICK', null::text, 'Cara pasangan nunjukin sayang yang paling kena buat {subject}?', 'Kata-kata apresiasi', 'Waktu bareng berkualitas', 'Bantuan hal sehari-hari', 'Kejutan hadiah kecil'),
      ('QUICK', null::text, 'Kalau akhir pekan kosong, {subject} paling pengin ngapain bareng?', 'Masak bareng di rumah', 'Ngopi di kafe tenang', 'Maraton serial favorit', 'Keliling kota santai'),
      ('QUICK', null::text, 'Saat {subject} lagi capek kerja, respon pasangan yang paling pas?', 'Dengerin cerita aja', 'Bantu urus makan malam', 'Ajak ketawa bahas ringan', 'Biarin istirahat tenang'),
      ('QUICK', null::text, 'Kalau mau merayakan hari spesial, {subject} lebih suka gaya mana?', 'Makan malam berdua', 'Tukar surat tulis tangan', 'Liburan singkat berdua', 'Perayaan simpel di rumah'),
      ('QUICK', null::text, 'Panggilan sayang yang paling bikin {subject} nyaman?', 'Nama panggilan singkat', 'Panggilan lucu buatan', 'Nama asli yang hangat', 'Bebas asal nadanya manis'),
      ('QUICK', null::text, 'Kalau pasangan lagi sibuk banget, {subject} biasanya pilih apa?', 'Kirim pesan penyemangat', 'Kasih ruang dulu aja', 'Kirim makanan ke sana', 'Tunggu sambil berkarya'),
      ('QUICK', null::text, 'Aktivitas bareng di rumah yang paling disukai {subject}?', 'Main gim berdua', 'Nonton sambil ngemil', 'Beres-beres sambil musik', 'Ngobrol ngalor-ngidul'),
      ('QUICK', null::text, 'Kalau mau minta maaf ke pasangan, gaya {subject} biasanya gimana?', 'Langsung bilang jujur', 'Tulis pesan yang rapi', 'Tunjukin lewat tindakan', 'Ngobrol sambil makan'),
      ('QUICK', null::text, 'Topik obrolan tengah malam favorit {subject} bareng pasangan?', 'Rencana masa depan', 'Cerita masa kecil lucu', 'Bahas film atau buku', 'Hal random bikin ketawa'),
      ('QUICK', null::text, 'Kalau pasangan kasih kejutan, {subject} paling suka yang gimana?', 'Kejutan kecil tiap hari', 'Rencana jalan rahasia', 'Barang yang lama diincar', 'Masakan buatan sendiri'),
      ('QUICK', null::text, 'Saat jalan berdua ke tempat baru, peran favorit {subject}?', 'Si pembuat itinerary', 'Si penunjuk arah jalan', 'Si tukang foto momen', 'Si pengikut santai'),
      ('QUICK', null::text, 'Seberapa sering {subject} nyaman berkabar saat lagi berjauhan?', 'Tiap ada momen lucu', 'Pagi dan malam cukup', 'Video call sebelum tidur', 'Chat singkat sela sibuk'),
      ('QUICK', null::text, 'Kalau nonton film bareng, kebiasaan {subject} yang paling khas?', 'Suka nebak alur cerita', 'Fokus sampai film tamat', 'Sambil ngemil terus', 'Suka bahas setelah tamat'),
      ('QUICK', null::text, 'Di pagi hari libur, {subject} biasanya lebih pengin apa bareng?', 'Sarapan bareng santai', 'Tidur siang lebih lama', 'Olahraga ringan pagi', 'Ngopi sambil ngobrol'),
      ('QUICK', null::text, 'Kalau lagi bingung ambil keputusan, {subject} pengin pasangan gimana?', 'Kasih sudut pandang baru', 'Bantu bikin pro dan kon', 'Dengerin sampai nemu ide', 'Dukung pilihan akhirnya'),
      ('QUICK', null::text, 'Gaya foto berdua yang paling disukai {subject}?', 'Candid natural aja', 'Pose lucu dan santai', 'Foto pemandangan berdua', 'Selfie cepat sekali klik'),
      ('QUICK', null::text, 'Kalau hujan deras pas rencana jalan, {subject} biasanya pilih apa?', 'Pindah nongkrong di kafe', 'Batalin dan santai rumah', 'Tetap jalan pakai payung', 'Cari makan kuah hangat'),
      ('QUICK', null::text, 'Hal yang paling bikin {subject} merasa dihargai pasangan?', 'Diingat detail kecilnya', 'Didengarkan tanpa disela', 'Diajak diskusi keputusan', 'Diapresiasi usaha harian'),
      ('QUICK', null::text, 'Kalau makan bareng di luar, gaya pesan makanan {subject}?', 'Pesan beda buat sharing', 'Pilih menu andalan aman', 'Coba menu paling unik', 'Tanya menu rekomendasi'),
      ('QUICK', null::text, 'Saat butuh waktu sendiri, cara {subject} bilang ke pasangan?', 'Bilang jujur butuh rehat', 'Minta jeda beberapa jam', 'Tetap dekat tapi diam', 'Kasih jadwal ketemu lagi'),
      ('QUICK', null::text, 'Hadiah ulang tahun yang paling berkesan buat {subject}?', 'Pengalaman seru berdua', 'Barang fungsional harian', 'Karya buatan tangan', 'Makan di tempat incaran'),
      ('QUICK', null::text, 'Kalau pasangan lagi sedih, cara pertama {subject} menghibur?', 'Peluk dan temenin diam', 'Tanya butuh dibantu apa', 'Bawain minuman favorit', 'Ajak keluar cari angin'),
      ('QUICK', null::text, 'Tradisi kecil berdua yang paling ingin dijaga {subject}?', 'Obrolan rutin mingguan', 'Foto bareng tiap liburan', 'Makan bareng tanpa gawai', 'Cerita sebelum tidur'),
      ('QUICK', null::text, 'Kalau lagi belanja bulanan bareng, gaya {subject} biasanya?', 'Ikut daftar belanja rapi', 'Sambil cari camilan baru', 'Teliti bandingin harga', 'Cepat ambil lalu pulang'),
      ('QUICK', null::text, 'Saat lagi senang dapat kabar baik, {subject} biasanya ngapain dulu?', 'Langsung telepon dia', 'Simpan cerita langsung', 'Kirim chat antusias', 'Ajak rayakan makan enak'),

      -- RELATIONSHIP: STUDY_CASE - Tema 1: Komunikasi (6 soal)
      ('STUDY_CASE', 'Seharian penuh {subject} ketemu banyak masalah di kantor sampai kepala terasa penuh. Pas sampai rumah, pasangan kelihatan antusias mau cerita soal harinya yang seru.', 'Di momen seperti itu, {subject} paling pengin ngelakuin apa?', 'Bilang jujur lagi capek, minta jeda 15 menit lalu siap dengerin cerita pasangan', 'Dengerin cerita pasangan dulu biar suasana adem, baru gantian cerita soal kantor', 'Minta pelukan dulu tanpa banyak kata supaya energi balik sebelum mulai ngobrol', 'Ajak makan bareng santai dulu sambil pelan-pelan saling cerita hari masing-masing'),
      ('STUDY_CASE', 'Kalian habis beda pendapat soal rencana akhir pekan dan suasananya sempat agak kaku. Dua jam berlalu, kedua pihak sudah lebih tenang tapi belum ada yang mulai bicara lagi.', 'Cara baikan yang paling nyaman buat {subject} itu yang mana?', 'Langsung nyamperin duluan dan ajak bahas pelan-pelan dari sudut pandang masing-masing', 'Bawain minuman atau camilan kesukaan pasangan sebagai kode damai lalu ngobrol santai', 'Kirim pesan singkat yang jujur soal perasaan biar lebih tertata sebelum tatap muka', 'Peluk dulu sebentar buat cairin suasana, baru cari jalan tengah yang sama-sama enak'),
      ('STUDY_CASE', 'Pasangan lagi curhat soal teman kerjanya yang bikin kesal. Dari cerita itu, {subject} sebenarnya langsung kepikiran solusi praktis yang bisa dicoba besok.', 'Biasanya respon pertama yang paling natural buat {subject}?', 'Dengerin penuh dulu sampai pasangan lega, baru tanya apakah butuh saran atau nggak', 'Validasi perasaannya dulu, lalu kasih solusi pelan-pelan kalau suasananya udah pas', 'Tanya langsung di awal apakah pasangan cuma mau didengerin atau mau diskusi solusi', 'Temenin cerita sambil bantu petain masalahnya bareng biar pasangan nemu jalan sendiri'),
      ('STUDY_CASE', 'Sudah tiga hari kalian sama-sama sibuk lembur dan cuma sempat berkabar singkat soal hal teknis. Rasanya komunikasi jadi kering walau nggak ada masalah apa pun.', 'Langkah kecil apa yang paling dipilih {subject} biar terasa dekat lagi?', 'Jadwalin telepon santai 15 menit sebelum tidur khusus buat nanya kabar tanpa bahas kerjaan', 'Kirim pesan suara hangat di sela istirahat buat bilang kangen dan kasih semangat', 'Langsung bikin janji makan malam bareng di akhir pekan tanpa pegang ponsel sama sekali', 'Kirim foto kegiatan ringan atau meme lucu biar tetap merasa hadir di hari masing-masing'),
      ('STUDY_CASE', 'Pasangan secara nggak sengaja bilang sesuatu yang bikin hati {subject} sedikit mengganjal, padahal nadanya santai dan jelas nggak bermaksud menyakiti.', 'Biasanya {subject} menyikapi hal kecil seperti itu gimana?', 'Langsung bilang baik-baik saat itu juga supaya nggak kepikiran dan cepat selesai', 'Tunggu sampai hati tenang dulu, lalu obrolin pelan pas lagi santai berdua nanti', 'Tanya klarifikasi maksud kalimatnya dengan nada ringan biar nggak salah paham sendiri', 'Cerna dulu apakah memang perlu dibahas, kalau masih mengganjal baru disampaikan jujur'),
      ('STUDY_CASE', 'Kalian lagi di acara ramai bareng teman-teman dan energi sosial {subject} mulai habis. Pasangan kelihatan masih asyik ngobrol dan belum sadar {subject} sudah capek.', 'Cara komunikasi yang paling nyaman dipilih {subject}?', 'Bisikin pelan ke pasangan kalau energi mulai habis dan minta izin pamit agak awal', 'Pakai kode rahasia yang udah disepakati biar pasangan tahu kapan waktunya pulang', 'Izin duduk sebentar di sudut tenang atau ambil udara segar sambil tetap kasih kabar', 'Tunggu obrolan pasangan selesai satu topik, lalu ajak pulang bareng dengan santai'),

      -- RELATIONSHIP: STUDY_CASE - Tema 2: Uang bersama (6 soal)
      ('STUDY_CASE', 'Kalian lagi nabung bareng buat tujuan impian tahun depan. Tiba-tiba ada kebutuhan mendadak dari salah satu keluarga yang cukup besar dan tabungan pribadi belum cukup.', 'Kalau menghadapi situasi ini, {subject} lebih condong ke langkah mana?', 'Duduk bareng dulu, sepakatin batas bantuan yang aman, baru ambil keputusan bersama', 'Pakai sebagian tabungan bareng dulu untuk darurat, lalu bikin jadwal ganti pelan-pelan', 'Jaga tabungan bareng tetap utuh, lalu cari cara bantu dari pos pribadi masing-masing', 'Bantu semampunya sekarang sambil ajak anggota keluarga lain patungan cari jalan keluar'),
      ('STUDY_CASE', 'Setiap bulan kalian sering keluar makan, nonton, dan jalan bareng di akhir pekan. Belakangan pengeluaran kencan terasa makin besar dan belum ada aturan bagi biaya yang jelas.', 'Cara atur biaya kencan yang paling bikin {subject} nyaman?', 'Bikin kantong kas bareng tiap bulan dengan nominal yang sama-sama disepakati dari awal', 'Gantian bayar secara bergiliran biar terasa santai tanpa perlu hitung detail tiap struk', 'Bagi berdasarkan proporsi kemampuan masing-masing supaya nggak ada yang merasa berat', 'Catat pengeluaran bareng di aplikasi sederhana lalu bereskan selisihnya tiap akhir bulan'),
      ('STUDY_CASE', 'Pasangan punya keinginan beli barang hobi yang harganya lumayan, sementara kalian juga lagi ngejar target tabungan liburan bersama tiga bulan lagi.', 'Menurut {subject}, cara diskusi yang paling pas soal ini?', 'Cek bareng progres tabungan dulu, kalau target tetap aman silakan beli dengan tenang', 'Sepakatin jatah uang jajan pribadi tiap bulan yang bebas dipakai tanpa perlu izin lagi', 'Ajak tunda sebentar sampai setelah liburan biar pengeluaran bulan ini tetap terkendali', 'Bantu cari alternatif harga lebih ramah atau cicilan ringan yang nggak ganggu tabungan'),
      ('STUDY_CASE', 'Kalian baru saja dapat bonus kerja yang lumayan di bulan yang sama. Ada beberapa pilihan penggunaan dana tambahan ini yang sama-sama menarik.', 'Kalau keputusan ada di tangan {subject}, pembagian mana yang paling pas?', 'Masukin sebagian besar ke tabungan tujuan bersama, sisanya buat perayaan makan enak', 'Bagi rata: sebagian untuk dana darurat, sebagian investasi, dan sebagian bebas dipakai', 'Lunasin dulu semua kebutuhan penting yang tertunda baru nikmati sisanya tanpa beban', 'Simpan dulu di rekening terpisah sambil diskusi tenang mau dipakai buat rencana apa'),
      ('STUDY_CASE', 'Saat merencanakan liburan berdua, gaya pengeluaran kalian sedikit berbeda. Satu orang lebih suka penginapan nyaman agak mahal, satunya lebih suka hemat di penginapan demi kuliner.', 'Cara kompromi anggaran liburan yang paling cocok buat {subject}?', 'Tentukan batas total biaya dulu, lalu bagi adil antara penginapan nyaman dan kuliner', 'Kombinasikan saja: dua malam di penginapan simpel, satu malam terakhir di tempat incaran', 'Tulis daftar prioritas masing-masing lalu pilih titik tengah yang sama-sama bikin puas', 'Sisihkan pos khusus untuk satu hal impian tiap orang supaya sama-sama dapat pengalaman'),
      ('STUDY_CASE', 'Kalian mulai serius memikirkan masa depan dan merasa perlu lebih terbuka soal kondisi keuangan, seperti kebiasaan menabung, tanggungan, dan target finansial.', 'Pendekatan obrolan soal uang yang paling nyaman buat {subject}?', 'Mulai dari bahas nilai dan kebiasaan finansial dulu sebelum masuk ke rincian angka', 'Bikin sesi obrolan santai khusus akhir pekan sambil ngopi biar nggak terasa kaku', 'Tulis masing-masing target keuangan setahun ke depan lalu cocokkan mana yang bisa bareng', 'Buka-bukaan bertahap sesuai kebutuhan rencana bersama biar tetap nyaman dan saling percaya'),

      -- RELATIONSHIP: STUDY_CASE - Tema 3: Karier dan jarak (6 soal)
      ('STUDY_CASE', '{subject} baru saja dapat tawaran kerja impian di kota lain. Peluang berkembangnya besar dan gajinya naik lumayan, tapi artinya kalian harus LDR minimal satu tahun.', 'Apa yang paling {subject} butuhin dari pasangan saat dapat kabar ini?', 'Diajak ngobrol panjang dan jujur soal untung ruginya buat berdua sebelum mutusin', 'Didukung penuh buat ambil peluangnya, lalu atur jadwal ketemu dan komunikasi bareng', 'Dikasih waktu beberapa hari buat mikir tenang dulu tanpa tekanan keputusan cepat', 'Ditemenin bikin rencana jangka panjang biar tahu kapan kira-kira bisa satu kota lagi'),
      ('STUDY_CASE', 'Jadwal kerja kalian belakangan benar-benar bertolak belakang. Saat {subject} baru selesai kerja dan pengin santai, pasangan justru baru mulai sibuk dengan tugasnya.', 'Cara menjaga kedekatan yang paling dipilih {subject} di fase ini?', 'Sepakatin satu waktu khusus tiap minggu yang nggak boleh diganggu kerjaan apa pun', 'Manfaatin momen kecil seperti sarapan bareng atau pesan suara rutin di sela jadwal', 'Bikin kalender bareng biar sama-sama tahu kapan jam senggang untuk sekadar telepon', 'Saling kirim catatan singkat tiap hari supaya tetap update meski jarang ketemu langsung'),
      ('STUDY_CASE', 'Pasangan lagi mempertimbangkan lanjut kuliah lagi sambil tetap bekerja. Artinya waktu luang berdua bakal berkurang cukup banyak selama dua tahun ke depan.', 'Kalau berada di posisi ini, sikap yang paling pas menurut {subject}?', 'Dukung penuh rencananya dan bantu atur ulang ritme kencan biar tetap berkualitas', 'Diskusi jujur dulu soal pembagian waktu dan dukungan apa yang paling dibutuhin', 'Ubah gaya kencan jadi lebih simpel, seperti nemenin belajar bareng di kafe tenang', 'Bikin kesepakatan evaluasi tiap beberapa bulan supaya tetap seimbang antara studi dan kita'),
      ('STUDY_CASE', 'Pekerjaan {subject} saat ini stabil dan nyaman, tapi akhir-akhir ini terasa jenuh. Ada peluang pindah jalur karier yang seru, namun butuh penyesuaian gaji di awal.', 'Sebelum melangkah, dukungan seperti apa yang paling {subject} harapkan?', 'Diajak hitung bareng kesiapan dana cadangan biar pindah jalur tetap terasa aman', 'Didengarkan alasan jenuhnya dan dibantu lihat potensi diri dari sudut pandang pasangan', 'Diberi semangat untuk coba peluang baru sambil bikin rencana cadangan kalau belum cocok', 'Ditemenin riset kecil-kecilan soal bidang baru itu biar keputusan terasa lebih mantap'),
      ('STUDY_CASE', 'Kalian sedang menjalani hubungan jarak jauh dan tiba-tiba rencana ketemu akhir pekan harus batal karena ada tugas mendadak yang nggak bisa ditinggal.', 'Reaksi yang paling mendekati cara {subject} menghadapi batalnya rencana?', 'Jujur bilang kecewa sebentar, lalu langsung cari tanggal pengganti biar ada yang ditunggu', 'Ganti rencana jadi kencan virtual sambil nonton film bareng dan pesan makanan samaan', 'Kasih ruang buat pasangan beresin tugasnya dulu, baru ngobrol santai pas udah lega', 'Kirim paket kecil atau makanan ke tempat pasangan supaya rasa kangennya tetap tersampaikan'),
      ('STUDY_CASE', 'Salah satu dari kalian mendapat proyek besar selama sebulan penuh yang bikin jam tidur dan akhir pekan ikut terpakai. Otomatis perhatian ke hubungan jadi berkurang sementara.', 'Kesepakatan sementara apa yang paling bikin {subject} tenang?', 'Bikin batas jelas tanggal selesai proyeknya dan rencanain liburan singkat setelah beres', 'Cukup saling kasih kabar singkat pagi dan malam supaya nggak merasa hilang kontak', 'Tetap sempatkan makan bareng sekali seminggu walau cuma satu jam di dekat tempat kerja', 'Saling ingatkan untuk jaga kesehatan dan nggak baper kalau balasan chat agak lama'),

      -- RELATIONSHIP: STUDY_CASE - Tema 4: Keluarga (6 soal)
      ('STUDY_CASE', 'Hari raya tinggal sebulan lagi. Kedua keluarga sama-sama berharap kalian bisa datang di hari pertama, padahal kota asal masing-masing cukup berjauhan.', 'Jalan keluar mana yang paling cocok buat {subject}?', 'Gantian tiap tahun biar sama-sama adil dan kedua keluarga sudah tahu jadwalnya', 'Hari pertama di satu keluarga, lalu hari berikutnya langsung berangkat ke keluarga lain', 'Masing-masing pulang ke keluarganya dulu di hari pertama, baru ketemu setelahnya', 'Ajak diskusi kedua keluarga lebih awal untuk cari waktu kumpul bareng yang paling pas'),
      ('STUDY_CASE', 'Keluarga besar sering kasih saran atau komentar soal rencana hidup kalian, mulai dari pekerjaan sampai kapan mau melangkah lebih serius. Maksud mereka baik, tapi kadang bikin tertekan.', 'Cara menyikapi yang paling nyaman buat {subject}?', 'Dengerin dengan sopan sambil senyum, lalu tetap jalan sesuai kesepakatan kalian berdua', 'Masing-masing bantu jelasin pelan ke keluarganya sendiri kalau kalian punya ritme sendiri', 'Bahas berdua setelah acara supaya nggak ada yang memendam rasa nggak nyaman sendirian', 'Alihkan obrolan ke topik ringan lain dengan ramah biar suasana kumpul tetap hangat'),
      ('STUDY_CASE', 'Orang tua sedang butuh bantuan lebih sering di akhir pekan untuk urusan rumah atau antar-jemput, padahal akhir pekan biasanya jadi satu-satunya waktu santai kalian berdua.', 'Pengaturan waktu yang paling masuk akal menurut {subject}?', 'Bagi akhir pekan jadi dua: satu hari bantu keluarga, satu hari tetap khusus berdua', 'Ajak pasangan ikut bantu bareng sekalian silaturahmi, lalu cari waktu santai setelahnya', 'Koordinasi sama saudara lain buat gantian jadwal biar beban tetap seimbang dan adil', 'Geser waktu kencan ke malam hari kerja biar akhir pekan lebih fleksibel buat keluarga'),
      ('STUDY_CASE', 'Kalian berdua pertama kali mau mengajak pasangan ikut acara kumpul keluarga besar yang cukup ramai. Suasananya hangat tapi pasti banyak pertanyaan perkenalan.', 'Persiapan apa yang paling penting menurut {subject} sebelum datang?', 'Ceritain dulu karakter anggota keluarga yang bakal ditemui biar pasangan nggak kaget', 'Sepakatin buat selalu saling dampingi dan jangan ninggalin pasangan sendirian terlalu lama', 'Datang nggak usah terlalu lama dulu di pertemuan pertama biar tetap nyaman dan berkesan', 'Bawa buah tangan simpel pilihan berdua sebagai pembuka obrolan yang hangat dengan keluarga'),
      ('STUDY_CASE', 'Kebiasaan keluarga kalian ternyata cukup berbeda: satu keluarga terbiasa sering kumpul spontan tiap minggu, sementara keluarga satunya lebih jarang kumpul tapi selalu terencana.', 'Cara menjembatani perbedaan kebiasaan ini yang paling pas buat {subject}?', 'Komunikasiin batas energi masing-masing biar tahu kapan ikut bareng dan kapan rehat', 'Hadir di momen paling penting dari kedua keluarga, sementara acara rutin dibuat fleksibel', 'Bikin jadwal bulanan bersama supaya kunjungan ke dua keluarga tetap terasa seimbang', 'Saling hargai gaya keluarga masing-masing tanpa membandingkan mana yang lebih akrab'),
      ('STUDY_CASE', 'Ada anggota keluarga yang meminjam uang dalam jumlah lumayan dan janji mengembalikan dalam beberapa bulan. Situasi ini sedikit memengaruhi rencana pengeluaran kalian.', 'Sikap yang paling dipilih {subject} saat menghadapi hal ini?', 'Bahas berdua dulu seberapa besar nominal yang sanggup dibantu tanpa ganggu kebutuhan utama', 'Tentukan sejak awal apakah bantuan ini pinjaman berbatas waktu atau bantuan ikhlas saja', 'Sampaikan jawaban ke keluarga secara kompak setelah kalian sepakat agar nggak serba salah', 'Bantu sesuai kemampuan sekarang dan tawarkan bantuan tenaga atau saran kalau dana terbatas'),

      -- RELATIONSHIP: STUDY_CASE - Tema 5: Rencana ke depan (6 soal)
      ('STUDY_CASE', 'Kalian mulai membayangkan tempat tinggal ideal untuk beberapa tahun ke depan. Ada pilihan tinggal di pusat kota dekat tempat kerja atau di pinggiran kota yang lebih tenang dan luas.', 'Kalau {subject} boleh memilih prioritas utama tempat tinggal, mana yang paling pas?', 'Dekat tempat kerja biar hemat waktu di jalan dan punya lebih banyak waktu bareng di rumah', 'Area yang lebih tenang dan asri walau perjalanan agak jauh, demi istirahat lebih nyaman', 'Cari titik tengah yang akses transportasinya gampang dan dekat fasilitas kebutuhan harian', 'Sewa dulu di area incaran selama setahun biar tahu langsung cocok atau nggaknya'),
      ('STUDY_CASE', 'Saat membayangkan lima tahun ke depan, ada banyak hal yang ingin dicapai: karier mapan, punya tempat tinggal sendiri, keliling tempat baru, atau mulai usaha sampingan.', 'Untuk saat ini, prioritas mana yang paling dekat di hati {subject}?', 'Bangun fondasi keuangan dan dana darurat yang kuat dulu supaya langkah lain lebih tenang', 'Fokus kembangin karier dan keahlian biar peluang penghasilan makin luas ke depannya', 'Seimbangkan nabung dengan tetap menikmati pengalaman liburan dan momen seru berdua', 'Mulai nyicil rencana tempat tinggal atau aset jangka panjang sedikit demi sedikit'),
      ('STUDY_CASE', 'Kalian berdua harus mengambil keputusan besar yang berdampak panjang, misalnya pindah kota atau memulai proyek bersama. Ada rasa antusias tapi juga sedikit ragu.', 'Gaya mengambil keputusan besar yang paling cocok buat {subject}?', 'Bikin daftar plus-minus secara rinci lalu bandingin skenario terbaik dan terburuknya', 'Beri waktu tenang beberapa hari buat mikir masing-masing, lalu diskusi sampai sepakat', 'Minta masukan dari satu atau dua orang terpercaya yang pernah ada di situasi serupa', 'Coba langkah kecil dulu sebagai uji coba sebelum komitmen penuh ke keputusan besarnya'),
      ('STUDY_CASE', 'Dalam keseharian nanti kalau tinggal bareng, urusan rumah seperti masak, bersih-bersih, belanja, dan bayar tagihan perlu dibagi biar nggak menumpuk di satu orang.', 'Sistem pembagian tugas rumah yang paling bikin {subject} nyaman?', 'Bagi tugas sesuai yang paling disukai atau dikuasai masing-masing biar nggak terasa berat', 'Gantian jadwal tiap minggu supaya sama-sama bisa semua hal dan terasa adil merata', 'Kerjain bareng-bareng di akhir pekan sambil pasang musik biar sekalian jadi waktu berdua', 'Pakai sistem fleksibel sesuai siapa yang lagi lebih longgar waktunya di hari itu'),
      ('STUDY_CASE', 'Kalian lagi ngobrol soal gaya hidup ke depan. Satu sisi ingin hidup simpel dan hemat biar cepat capai target besar, sisi lain ingin tetap menikmati kenyamanan kecil sehari-hari.', 'Titik seimbang yang paling cocok buat {subject} itu seperti apa?', 'Hemat di pos rutin kurang penting, tapi tetap sisihkan dana buat hal yang bikin senang', 'Fokus hemat agak ketat di awal selama target jelas, baru lebih santai kalau sudah tercapai', 'Tetapkan persen tabungan tetap di awal bulan, sisanya bebas dinikmati tanpa rasa bersalah', 'Evaluasi gaya hidup tiap enam bulan agar selalu sesuai kondisi dan kebutuhan terbaru'),
      ('STUDY_CASE', 'Di masa depan, pasti ada fase ketika ritme hidup makin sibuk dan hubungan terasa rutin. Kalian ingin punya kebiasaan kecil agar tetap merasa dekat seperti di awal.', 'Kebiasaan jangka panjang mana yang paling ingin dijaga {subject}?', 'Punya jadwal kencan rutin minimal seminggu sekali meski cuma makan atau jalan santai', 'Sesi ngobrol jujur tiap akhir bulan buat cek kabar hati dan rencana bulan berikutnya', 'Tetap jadwalkan liburan singkat berdua minimal setahun sekali buat isi ulang energi', 'Biasakan makan malam atau ngopi bareng tanpa gawai biar obrolan harian tetap hidup')
    ) as t(style, ctx, prompt, c1, c2, c3, c4)
  loop
    if exists (
      select 1 from public.questions
      where category_id = v_cat and text = v_item.prompt
    ) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, false),
      (v_q, 2, v_item.c2, false),
      (v_q, 3, v_item.c3, false),
      (v_q, 4, v_item.c4, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

-- 2. Seed 60 soal Partner's Family (30 QUICK + 30 STUDY_CASE), idempoten per soal.
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'partners-family';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- PARTNER'S FAMILY: QUICK (30 soal)
      ('QUICK', null::text, 'Kalau kumpul keluarga, {subject} biasanya paling sering ngapain?', 'Bantu-bantu di dapur', 'Ngobrol sama yang tua', 'Main sama anak kecil', 'Cari pojokan tenang'),
      ('QUICK', null::text, 'Siapa yang paling sering dihubungi {subject} di keluarga?', 'Ibu', 'Ayah', 'Kakak atau adik', 'Anggota keluarga lain'),
      ('QUICK', null::text, 'Di grup chat keluarga, gaya {subject} biasanya gimana?', 'Rajin balas dan kirim', 'Cuma balas pas penting', 'Seringnya kirim stiker', 'Pembaca setia tanpa chat'),
      ('QUICK', null::text, 'Kalau pulang ke rumah keluarga, hal pertama yang dicari {subject}?', 'Masakan khas rumah', 'Langsung peluk orang tua', 'Rebahan di kamar lama', 'Ngecek hewan peliharaan'),
      ('QUICK', null::text, 'Peran paling khas {subject} saat ada acara keluarga?', 'Si tukang dokumentasi', 'Si pengatur logistik', 'Si pencair suasana', 'Si penenang di belakang'),
      ('QUICK', null::text, 'Kalau liburan bareng keluarga, gaya favorit {subject}?', 'Wisata kuliner bareng', 'Menginap di vila tenang', 'Jalan ke tempat wisata', 'Kumpul santai di rumah'),
      ('QUICK', null::text, 'Momen kumpul keluarga yang paling ditunggu {subject}?', 'Makan besar bareng', 'Ngobrol santai malam', 'Foto keluarga lengkap', 'Main gim atau kartu'),
      ('QUICK', null::text, 'Kalau mau beli oleh-oleh buat keluarga, {subject} biasa pilih apa?', 'Makanan khas lokal', 'Buah segar buat rumah', 'Barang fungsional', 'Sesuai titipan mereka'),
      ('QUICK', null::text, 'Saat ada ulang tahun di keluarga, gaya perayaan keluarga {subject}?', 'Makan bareng di luar', 'Beli kue potong di rumah', 'Kirim ucapan di grup', 'Masak spesial di rumah'),
      ('QUICK', null::text, 'Siapa yang paling sering jadi tempat curhat {subject} di keluarga?', 'Orang tua', 'Saudara kandung', 'Sepupu yang sebaya', 'Simpan dulu baru cerita'),
      ('QUICK', null::text, 'Suasana rumah keluarga {subject} sehari-hari lebih sering gimana?', 'Ramai dan penuh obrolan', 'Tenang tapi tetap akrab', 'Sibuk masing-masing dulu', 'Suka bercanda santai'),
      ('QUICK', null::text, 'Kalau makan bareng keluarga di rumah, kebiasaan {subject}?', 'Bantu siapin meja makan', 'Bantu cuci piring beres', 'Paling lama ngobrolnya', 'Nambah lauk favorit'),
      ('QUICK', null::text, 'Topik obrolan favorit di meja makan keluarga {subject}?', 'Cerita aktivitas harian', 'Kenangan lucu masa lalu', 'Rencana liburan keluarga', 'Bahas makanan enak'),
      ('QUICK', null::text, 'Kalau kangen rumah, hal yang paling dirindukan {subject}?', 'Masakan rumah yang khas', 'Suasana ngobrol santai', 'Kenyamanan kamar sendiri', 'Candaan anggota keluarga'),
      ('QUICK', null::text, 'Saat ada masalah kecil di rumah, keluarga {subject} biasanya?', 'Langsung bahas bareng', 'Tunggu suasana dingin', 'Dibantu satu-dua orang', 'Cairin pakai candaan'),
      ('QUICK', null::text, 'Gaya komunikasi {subject} sama orang tua biasanya gimana?', 'Telepon rutin mingguan', 'Chat singkat tiap hari', 'Video call pas senggang', 'Cerita puas pas pulang'),
      ('QUICK', null::text, 'Kalau ada anggota keluarga ulang tahun, hadiah khas {subject}?', 'Traktir makan favorit', 'Barang yang lagi butuh', 'Transfer atau amplop', 'Kue plus kartu ucapan'),
      ('QUICK', null::text, 'Di keluarga besar, {subject} biasanya paling cepat akrab sama siapa?', 'Sepupu seumuran', 'Tante atau om yang ramah', 'Keponakan kecil', 'Kakek atau nenek'),
      ('QUICK', null::text, 'Kalau lagi pulang kampung atau mudik, hal favorit {subject}?', 'Mampir makan legendaris', 'Keliling rumah kerabat', 'Santai di rumah aja', 'Reuni sama teman lama'),
      ('QUICK', null::text, 'Kebiasaan pagi di rumah keluarga {subject} pas hari libur?', 'Sarapan bareng di meja', 'Beres-beres rumah pagi', 'Ngopi atau ngeteh santai', 'Bangun siang santai'),
      ('QUICK', null::text, 'Kalau keluarga mau foto bersama, posisi khas {subject}?', 'Di barisan depan santai', 'Di pinggir atau belakang', 'Jadi juru foto keluarga', 'Bebas ikut arahan aja'),
      ('QUICK', null::text, 'Saat mengenalkan pasangan ke keluarga, gaya {subject} lebih suka?', 'Makan santai di rumah', 'Ngopi bareng di luar', 'Ikut acara keluarga', 'Kenalan satu per satu'),
      ('QUICK', null::text, 'Sifat yang paling banyak menurun dari keluarga ke {subject}?', 'Cara berbicara hangat', 'Selera humor khas', 'Sifat rapi dan teliti', 'Hobi makan atau masak'),
      ('QUICK', null::text, 'Kalau keluarga {subject} nonton TV bareng, pilihan favoritnya?', 'Film keluarga ringan', 'Acara komedi atau kuis', 'Berita atau dokumenter', 'Olahraga bareng'),
      ('QUICK', null::text, 'Saat ada kerabat berkunjung ke rumah, peran {subject} biasanya?', 'Siapin minum dan camilan', 'Temenin ngobrol di depan', 'Bantu rapikan ruangan', 'Sapa sebentar lalu rehat'),
      ('QUICK', null::text, 'Cara keluarga {subject} nunjukin rasa sayang paling sering?', 'Tanya sudah makan belum', 'Bawain makanan atau buah', 'Bantu urus hal praktis', 'Pelukan dan kata hangat'),
      ('QUICK', null::text, 'Kalau merencanakan liburan keluarga, {subject} biasanya jadi apa?', 'Pencari penginapan', 'Pemilih tempat makan', 'Pengatur jadwal jalan', 'Peserta santai aja'),
      ('QUICK', null::text, 'Waktu paling pas buat mampir ke rumah keluarga {subject}?', 'Sabtu siang santai', 'Minggu pagi sampai sore', 'Malam hari sambil makan', 'Kapan saja asal kabar'),
      ('QUICK', null::text, 'Hal yang bikin keluarga {subject} cepat merasa hangat ke tamu?', 'Ramah dan nyambung obrol', 'Bawa camilan sederhana', 'Mau ikut makan bareng', 'Sopan dan santai aja'),
      ('QUICK', null::text, 'Kalau diminta bantu acara keluarga, tugas yang paling disukai {subject}?', 'Urus konsumsi dan makan', 'Bantu desain atau foto', 'Antar-jemput keperluan', 'Sambut tamu yang datang'),

      -- PARTNER'S FAMILY: STUDY_CASE (30 soal)
      ('STUDY_CASE', 'Keluarga {subject} berencana mengadakan makan malam kumpul lengkap di akhir pekan ini, dan mereka sangat berharap pasangan bisa ikut datang bergabung.', 'Persiapan apa yang paling dipikirkan {subject} biar pasangan nyaman?', 'Kasih gambaran dulu siapa saja yang datang dan topik obrolan yang biasanya muncul', 'Dampingi pasangan sepanjang acara dan bantu kenalin pelan-pelan ke tiap anggota keluarga', 'Bawa buah tangan favorit keluarga supaya suasana langsung cair sejak baru datang', 'Sepakatin durasi kunjungan yang pas biar pasangan nggak kelelahan di pertemuan ramai'),
      ('STUDY_CASE', 'Di rumah keluarga {subject}, ada kebiasaan makan bersama dengan menu tradisional tertentu yang mungkin belum terlalu familiar buat pasangan.', 'Kalau pasangan kelihatan agak ragu mencicipi, sikap {subject} gimana?', 'Bantu kenalin rasanya pelan-pelan dan pastikan ada lauk lain yang pasti disukai pasangan', 'Bilang santai ke keluarga soal selera pasangan biar nggak ada yang memaksa mencicipi', 'Ambilin porsi kecil dulu buat dicoba bareng sambil ketawa santai biar nggak canggung', 'Tanya dulu sebelum datang makanan apa yang disukai pasangan supaya bisa disiapin juga'),
      ('STUDY_CASE', 'Keluarga {subject} lagi merencanakan liburan besar bersama selama tiga hari di luar kota. Jadwalnya cukup padat dengan banyak kunjungan ke tempat wisata.', 'Kalau pasangan diajak ikut, cara {subject} mengatur ritmenya gimana?', 'Pastikan tetap ada waktu istirahat atau jam santai berdua di sela jadwal keluarga', 'Diskusi dulu sama pasangan sebelum konfirmasi ikut penuh atau sebagian hari saja', 'Bantu kasih masukan ke keluarga supaya jadwalnya nggak terlalu mepet dan tetap nyaman', 'Siapin pasangan dari awal soal gaya liburan keluarga biar ekspektasinya sama-sama pas'),
      ('STUDY_CASE', 'Orang tua {subject} sering menelepon di malam hari untuk menanyakan kabar dan cerita panjang soal kegiatan harian. Kadang waktunya pas kalian lagi makan malam berdua.', 'Cara {subject} menyeimbangkan momen ini biasanya gimana?', 'Angkat sebentar buat sapa dengan hangat, lalu bilang bakal telepon balik habis makan', 'Ajak pasangan ikut menyapa sebentar lewat speaker biar suasana tetap terasa akrab', 'Tetap angkat kalau memang penting, tapi usahakan singkat biar waktu berdua nggak terpotong', 'Biasakan telepon orang tua di jam rutin lain biar malam hari lebih tenang berdua'),
      ('STUDY_CASE', 'Ada anggota keluarga {subject} yang sifatnya blak-blakan dan suka bercanda agak tajam, meski sebenarnya niatnya akrab dan nggak bermaksud menyinggung.', 'Supaya pasangan nggak salah paham, langkah apa yang dipilih {subject}?', 'Ceritain karakter anggota keluarga itu sebelum ketemu biar pasangan siap dan santai', 'Bantu timpalin candaannya dengan ringan kalau mulai terasa agak terlalu personal', 'Tanya perasaan pasangan setelah acara selesai biar bisa saling cerita kalau kurang nyaman', 'Beri tahu pelan ke anggota keluarga tersebut di waktu terpisah agar lebih jaga batasan'),
      ('STUDY_CASE', 'Keluarga {subject} punya grup chat yang sangat aktif dari pagi sampai malam, penuh berita, foto makanan, sampai pengingat kesehatan. Pasangan baru saja diundang masuk.', 'Saran apa yang paling mungkin {subject} kasih ke pasangan?', 'Bilang santai nggak perlu balas semua pesan, cukup muncul pas ada momen penting saja', 'Bantu kasih tahu siapa saja yang paling aktif biar pasangan nggak bingung sama namanya', 'Mute notifikasi grupnya saja dan cek sekali sehari biar tetap santai nggak terganggu', 'Sesekali kirim stiker sopan atau ucapan selamat biar tetap terasa hadir dan ramah'),
      ('STUDY_CASE', 'Saat berkunjung ke rumah keluarga {subject}, orang tua bersikeras menyiapkan banyak makanan dan membawakan bekal pulang yang banyak banget buat kalian berdua.', 'Respon yang paling bikin orang tua {subject} senang menurut {subject}?', 'Terima dengan antusias, puji masakannya, dan kirim foto pas nanti dimakan di rumah', 'Bantu rapikan dapur atau cuci piring setelah makan sebagai tanda terima kasih tulus', 'Bawa balik wadahnya dalam keadaan bersih plus isi buah atau camilan di kunjungan berikut', 'Duduk ngobrol agak lama setelah makan karena biasanya mereka paling senang ditemani'),
      ('STUDY_CASE', 'Salah satu saudara {subject} sedang butuh bantuan pindahan rumah di hari Sabtu, padahal kalian berdua sudah lama merencanakan jalan santai di hari yang sama.', 'Keputusan mana yang paling mencerminkan cara {subject} menyikapi ini?', 'Bantu pindahan di pagi sampai siang hari, lalu lanjutkan rencana jalan berdua di sorenya', 'Diskusi dulu dengan pasangan apakah mau ikut bantu bareng atau geser kencan ke hari Minggu', 'Bantu sebagian persiapan dari malam sebelumnya supaya hari Sabtu tetap bisa berbagi waktu', 'Cek dulu berapa orang yang sudah bantu biar bisa bagi jadwal tanpa bikin siapa pun kecewa'),
      ('STUDY_CASE', 'Di keluarga {subject}, keputusan besar biasanya suka didiskusikan bareng orang tua untuk minta restu dan pertimbangan. Sementara pasangan terbiasa memutuskan lebih mandiri.', 'Cara {subject} menjembatani kebiasaan ini gimana?', 'Sepakatin keputusan utamanya berdua dulu, baru sampaikan ke orang tua buat minta doa restu', 'Jelasin ke pasangan kalau cerita ke orang tua itu bentuk hormat, bukan serahkan keputusan', 'Pilih topik mana yang cukup diputuskan berdua dan mana yang memang perlu masukan keluarga', 'Libatkan orang tua sebatas dengar pengalaman mereka, lalu tetap putuskan bersama pasangan'),
      ('STUDY_CASE', 'Rumah keluarga {subject} sedang direnovasi kecil-kecilan dan suasananya agak berantakan. Mereka tetap mengajak kalian mampir makan siang karena sudah kangen.', 'Sikap yang paling dipilih {subject} di situasi ini?', 'Tetap datang dengan santai sambil bawa makanan jadi biar keluarga nggak repot masak', 'Ajak keluarga makan siang di luar dekat rumah mereka supaya semua lebih nyaman', 'Datang lebih awal buat bantu beres-beres sebentar sebelum makan siang bareng keluarga', 'Sampaikan ke pasangan kondisi rumahnya dari awal biar datang dengan pakaian santai aja'),
      ('STUDY_CASE', 'Orang tua {subject} mulai bertanya-tanya dengan nada ramah soal rencana jangka panjang kalian, termasuk soal karier dan langkah hubungan ke depan.', 'Cara {subject} menjawab pertanyaan seperti ini biasanya gimana?', 'Jawab santai tapi jelas garis besarnya tanpa perlu menjanjikan tanggal pasti dulu', 'Ambil alih obrolan dengan hangat biar pasangan nggak merasa disudutkan sendirian', 'Diskusi dulu berdua sebelum kunjungan soal jawaban kompak kalau topik ini muncul lagi', 'Ucapkan terima kasih atas perhatiannya dan minta didoakan supaya semua dilancarkan'),
      ('STUDY_CASE', 'Keluarga {subject} punya tradisi kumpul rutin setiap bulan di rumah salah satu kerabat. Bulan ini giliran jadwalnya berbarengan dengan acara teman dekat pasangan.', 'Cara mengatur kehadiran yang paling adil menurut {subject}?', 'Mampir sebentar ke acara keluarga dulu buat sapa, lalu lanjut ke acara teman pasangan', 'Masing-masing hadiri acaranya dulu karena jadwal bentrok, baru ketemu lagi malam hari', 'Izin baik-baik ke keluarga kali ini karena bulan depan pasti hadir penuh seperti biasa', 'Ajak diskusi pasangan mana acara yang paling penting dihadiri berdua lalu atur waktunya'),
      ('STUDY_CASE', 'Salah satu anggota keluarga {subject} menitipkan barang atau minta tolong dibelikan sesuatu saat kalian sedang jalan-jalan ke luar kota.', 'Biasanya {subject} menyikapi titipan keluarga seperti ini gimana?', 'Cek dulu apakah barangnya searah dengan rute jalan biar nggak mengganggu jadwal liburan', 'Tetap usahakan cari di hari terakhir sebelum pulang supaya nggak ribet bawa sejak awal', 'Kalau barangnya susah dicari, langsung bilang jujur dan tawarkan alternatif oleh-oleh lain', 'Batasi jumlah titipan sejak awal dengan sopan biar koper dan waktu liburan tetap aman'),
      ('STUDY_CASE', 'Keluarga {subject} sangat suka mengambil banyak foto dan membagikannya ke grup keluarga besar setiap kali kalian berkumpul bersama.', 'Kalau pasangan tipe yang agak pemalu di depan kamera, sikap {subject}?', 'Kasih tahu keluarga pelan-pelan biar foto barengnya cukup beberapa kali di awal acara saja', 'Ajak pasangan foto berdua dulu atau pose santai di pinggir biar nggak terasa kaku', 'Tanya pasangan foto mana yang nyaman dibagikan sebelum dikirim ke grup keluarga besar', 'Bantu cairkan suasana pas sesi foto pakai candaan biar hasilnya tetap natural dan santai'),
      ('STUDY_CASE', 'Saat sedang berkunjung ke rumah keluarga {subject}, terjadi sedikit perbedaan pendapat ringan antara dua anggota keluarga di ruang tamu.', 'Di momen agak canggung seperti itu, respon {subject} biasanya?', 'Ajak pasangan pindah sebentar ke teras atau dapur sambil bantu siapin minum biar adem', 'Bantu cairkan suasana dengan komentar netral lalu geser obrolan ke topik yang lebih ringan', 'Tetap tenang dan biarkan mereka menyelesaikannya sendiri karena biasanya cepat baikan lagi', 'Setelah suasana normal, jelasin singkat ke pasangan biar nggak kepikiran kejadian tadi'),
      ('STUDY_CASE', 'Hari ulang tahun salah satu orang tua {subject} jatuh di hari kerja yang sibuk. Kalian ingin tetap bikin hari itu berkesan walau nggak bisa kumpul lama.', 'Ide kejutan yang paling cocok dengan gaya keluarga {subject}?', 'Kirim kue atau makanan favorit mereka ke rumah pas siang, lalu video call bareng malamnya', 'Mampir sebentar sepulang kerja bawa buah tangan lalu rayakan makan besar di akhir pekan', 'Bikin video ucapan singkat atau kartu tulis tangan hangat plus hadiah yang lagi butuh', 'Ajak saudara lain patungan beli hadiah impian orang tua lalu serahkan pas akhir pekan'),
      ('STUDY_CASE', 'Keluarga {subject} punya cara hemat yang khas, misalnya suka simpan kantong plastik atau cari promo belanja. Pasangan baru pertama kali melihat kebiasaan ini.', 'Cara {subject} cerita soal kebiasaan keluarga ke pasangan?', 'Ceritain dengan bangga dan santai karena kebiasaan itu bagian dari nilai hidup keluarga', 'Jadikan bahan obrolan hangat soal perbedaan kebiasaan kecil di rumah masing-masing', 'Bantu pasangan lihat sisi positifnya tanpa mengharuskan pasangan ikut gaya yang sama', 'Ketawa bareng ringan karena tiap keluarga pasti punya kebiasaan unik yang bikin kangen'),
      ('STUDY_CASE', 'Orang tua {subject} mulai menua dan kadang butuh bantuan urusan teknologi seperti aplikasi ponsel, perbankan digital, atau belanja daring.', 'Kalau mereka sering minta tolong mendadak, sikap {subject} gimana?', 'Bantu pelan-pelan sambil tulisin langkah singkatnya di catatan biar mereka makin mandiri', 'Luangkan waktu khusus tiap kunjungan untuk cek ponsel dan beresin kendala teknis mereka', 'Tangani dengan sabar lewat telepon atau panggilan video sambil pandu satu per satu', 'Bagi peran sama saudara lain supaya ada yang siap bantu kalau lagi sama-sama sibuk'),
      ('STUDY_CASE', 'Keponakan kecil di keluarga {subject} sangat aktif dan langsung nempel mengajak pasangan main terus sepanjang kunjungan, padahal pasangan baru pertama kali ketemu.', 'Apa yang biasanya dilakukan {subject} di situasi ini?', 'Ikut nimbrung main bareng biar pasangan nggak kewalahan dan suasananya makin seru', 'Alihkan perhatian si kecil sesekali pakai camilan atau mainan biar pasangan bisa rehat', 'Bangga lihat pasangan bisa akrab, tapi tetap cek pelan apakah pasangan masih nyaman', 'Minta bantuan orang tua si kecil secara halus kalau mainannya sudah mulai terlalu ramai'),
      ('STUDY_CASE', 'Di rumah keluarga {subject}, tamu selalu ditawari makan berkali-kali sebagai bentuk keramahan. Kalau menolak terlalu cepat, kadang tuan rumah merasa kurang menjamu.', 'Tips apa yang bakal {subject} kasih ke pasangan sebelum mampir?', 'Ambil porsi kecil dulu di awal supaya masih ada ruang kalau nanti ditawari tambah lagi', 'Puji rasa makanannya dengan tulus dan bilang sudah sangat kenyang dengan nada hangat', 'Minum teh atau cicipi sedikit camilan saja sudah cukup bikin keluarga merasa dihargai', 'Bantu jelasin pelan ke keluarga kalau pasangan memang tipe yang makannya porsi kecil'),
      ('STUDY_CASE', 'Keluarga {subject} berencana mengadakan foto studio bersama untuk kenang-kenangan tahunan dan mengajak pasangan ikut masuk di beberapa frame foto.', 'Bagaimana {subject} membicarakan ajakan ini dengan pasangan?', 'Tanya santai apakah pasangan nyaman ikut tanpa memaksa kalau masih terasa terlalu cepat', 'Bantu koordinasi tema warna baju yang simpel biar pasangan gampang menyesuaikan pakaiannya', 'Atur supaya ada sesi foto keluarga inti terpisah dan sesi foto ramai bareng pasangan juga', 'Yakinkan pasangan kalau ajakan itu tanda keluarga sudah merasa hangat dan menyambut baik'),
      ('STUDY_CASE', 'Salah satu kerabat {subject} punya usaha rumahan makanan dan sering menawarkan produknya saat kumpul keluarga. Rasanya enak tapi kadang porsinya terlalu banyak buat kalian.', 'Cara {subject} menyikapi hal ini dengan tetap menjaga hubungan baik?', 'Beli secukupnya sesuai yang sanggup dihabiskan lalu bantu rekomendasikan ke teman lain', 'Pesan pas lagi ada acara atau butuh hantaran biar sama-sama bermanfaat dan nggak mubazir', 'Cicipi dengan antusias dan kasih masukan positif tanpa merasa harus borong setiap kali', 'Patungan beli sama anggota keluarga lain supaya tetap mendukung usaha mereka dengan wajar'),
      ('STUDY_CASE', 'Saat libur panjang, keluarga {subject} ingin kalian menginap dua malam di rumah mereka. Sementara kalian juga masih butuh satu hari istirahat di rumah sendiri sebelum kerja.', 'Pengaturan jadwal yang paling pas menurut {subject}?', 'Menginap satu malam penuh saja biar tetap maksimal kumpulnya, lalu pulang sore hari kedua', 'Datang lebih pagi di hari pertama dan pulang siang hari kedua biar masih sempat rehat', 'Sampaikan dari awal jadwal kepulangan biar keluarga sudah siap dan tetap senang ketemu', 'Tawarkan kompensasi kunjungan makan malam tambahan minggu depan kalau kali ini singkat'),
      ('STUDY_CASE', 'Orang tua {subject} sangat suka memberi oleh-oleh bahan masakan mentah dari kampung atau kebun setiap kali kalian pulang, padahal kalian jarang sempat masak rumit.', 'Apa yang paling mungkin dilakukan {subject} dengan bahan-bahan itu?', 'Cari resep simpel bareng pasangan di akhir pekan biar masakannya tetap dinikmati berdua', 'Terima dengan senang hati, masak sebagian yang gampang, lalu bagi sisanya ke teman dekat', 'Pelan-pelan kasih tahu bahan apa yang paling sering dipakai biar lain kali lebih pas', 'Ajak orang tua berbagi resep andalan mereka sekalian jadi bahan obrolan hangat di telepon'),
      ('STUDY_CASE', 'Saudara {subject} meminta pendapat kalian soal pilihan karier atau usaha barunya karena merasa pandangan kalian berdua cukup objektif dan relevan.', 'Cara {subject} memberi masukan ke keluarga sendiri biasanya?', 'Dengerin rencananya sampai tuntas dulu, lalu kasih masukan yang jujur tapi tetap suportif', 'Bantu cari referensi atau kenalan yang relevan tanpa memaksakan pilihan tertentu ke mereka', 'Diskusi sebentar sama pasangan biar masukannya lebih lengkap dari dua sudut pandang', 'Tanyakan target utama mereka dulu supaya saran yang diberikan benar-benar pas kebutuhan'),
      ('STUDY_CASE', 'Keluarga {subject} baru saja tahu kalau pasangan punya hobi atau keahlian tertentu, lalu mereka jadi antusias bertanya banyak hal soal itu di acara kumpul.', 'Bagaimana {subject} melihat momen seperti ini?', 'Ikut bantu cerita sedikit biar pasangan nggak sungkan dan obrolannya mengalir makin akrab', 'Biarkan pasangan bercerita dengan gayanya sendiri sambil tetap dampingi di sebelahnya', 'Perhatikan apakah pasangan menikmati topiknya, kalau mulai panjang bantu geser topik pelan', 'Senang banget karena itu jadi jembatan alami supaya keluarga dan pasangan makin nyambung'),
      ('STUDY_CASE', 'Ada rencana perbaikan atau kebutuhan bersama di rumah orang tua yang butuh patungan antar saudara. Nominalnya perlu dibicarakan terbuka agar semua merasa adil.', 'Pendekatan yang paling dipilih {subject} dalam diskusi ini?', 'Usulkan rincian biaya yang jelas dulu lalu bagi sesuai kemampuan masing-masing saudara', 'Ajak rapat singkat antar saudara lewat panggilan video biar nggak salah paham di chat', 'Bahas dulu kemampuan pribadi bersama pasangan sebelum menyanggupi nominal tertentu', 'Tawarkan kontribusi tenaga atau urus vendor kalau kebetulan anggaran bulan itu lagi ketat'),
      ('STUDY_CASE', 'Saat kumpul keluarga besar, ada beberapa kerabat jauh yang jarang bertemu sehingga {subject} sendiri kadang lupa nama atau hubungan kekerabatannya.', 'Trik santai yang biasa dipakai {subject} biar suasana tetap hangat?', 'Sapa dengan senyum ramah dan panggilan sopan umum sambil dengar petunjuk dari obrolan', 'Tanya pelan ke orang tua atau saudara sebelumnya biar nggak salah sebut saat menyapa', 'Bawa suasana jadi cair dengan langsung kenalin diri duluan sambil tanya kabar mereka', 'Jujur aja dengan ramah kalau sudah lama nggak ketemu sambil ajak kenalan ulang santai'),
      ('STUDY_CASE', 'Pasangan ingin membelikan hadiah kecil untuk orang tua {subject} sebagai tanda terima kasih setelah beberapa kali dijamu makan di rumah.', 'Bantuan seperti apa yang paling pas {subject} berikan?', 'Kasih bocoran barang atau makanan yang memang lagi disukai orang tua biar pasti terpakai', 'Temenin pilih bareng biar hadiahnya terasa personal tapi tetap sederhana dan nggak ribet', 'Pastikan hadiahnya nggak perlu mahal karena orang tua lebih menghargai perhatiannya', 'Bantu serahkan di momen santai biar suasananya hangat dan orang tua nggak merasa sungkan'),
      ('STUDY_CASE', 'Setiap keluarga punya cara berbeda dalam mengekspresikan perhatian. Di keluarga {subject}, perhatian lebih sering ditunjukkan lewat tindakan praktis daripada kata-kata manis.', 'Cara {subject} menjelaskan dinamika ini ke pasangan gimana?', 'Ceritain contoh kecil sehari-hari supaya pasangan bisa menangkap bentuk sayang keluarga', 'Tunjukkan apresiasi lewat tindakan nyata juga karena itu bahasa yang paling mereka pahami', 'Ingatkan pasangan biar nggak salah kira sikap pendiam keluarga sebagai tanda kurang suka', 'Jembatani dengan sikap ramah dan hangat agar kedua gaya komunikasi bisa saling bertemu')
    ) as t(style, ctx, prompt, c1, c2, c3, c4)
  loop
    if exists (
      select 1 from public.questions
      where category_id = v_cat and text = v_item.prompt
    ) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, false),
      (v_q, 2, v_item.c2, false),
      (v_q, 3, v_item.c3, false),
      (v_q, 4, v_item.c4, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

-- Seed soal mode PREFERENCE (This or That) dan DRAW (Doodle Date) untuk 5 kategori (300 butir, idempoten per soal).

insert into public.categories (slug, name, mode_group)
values
  ('daily-vibes', 'Daily Vibes', 'PREFERENCE'),
  ('date-travel', 'Date & Travel', 'PREFERENCE'),
  ('animals', 'Animals', 'DRAW'),
  ('plants', 'Plants', 'DRAW'),
  ('objects', 'Objects', 'DRAW')
on conflict (slug) do nothing;

-- 1. Daily Vibes (PREFERENCE: 30 Quick + 30 Study Case)
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'daily-vibes';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK (30)
      ('QUICK', null::text, 'Night owl atau morning person?', 'Night owl', 'Morning person'),
      ('QUICK', null::text, 'Masak bareng atau order online?', 'Masak bareng', 'Order online'),
      ('QUICK', null::text, 'Kopi susu dingin atau teh hangat?', 'Kopi susu dingin', 'Teh hangat'),
      ('QUICK', null::text, 'Mandi air hangat atau air dingin?', 'Air hangat', 'Air dingin'),
      ('QUICK', null::text, 'Tidur pakai kipas atau AC?', 'Pakai kipas', 'Pakai AC'),
      ('QUICK', null::text, 'Chat panjang atau kirim voice note?', 'Chat panjang', 'Voice note'),
      ('QUICK', null::text, 'Nonton film atau maraton serial?', 'Nonton film', 'Maraton serial'),
      ('QUICK', null::text, 'Mie kuah atau mie goreng?', 'Mie kuah', 'Mie goreng'),
      ('QUICK', null::text, 'Nasi goreng atau sate ayam?', 'Nasi goreng', 'Sate ayam'),
      ('QUICK', null::text, 'Bubur ayam diaduk atau nggak diaduk?', 'Diaduk rata', 'Nggak diaduk'),
      ('QUICK', null::text, 'Camilan manis atau camilan asin?', 'Camilan manis', 'Camilan asin'),
      ('QUICK', null::text, 'Es krim cokelat atau vanila?', 'Es krim cokelat', 'Es krim vanila'),
      ('QUICK', null::text, 'Dengerin musik atau podcast santai?', 'Dengerin musik', 'Dengerin podcast'),
      ('QUICK', null::text, 'Tidur gelap total atau pakai lampu tidur?', 'Gelap total', 'Pakai lampu tidur'),
      ('QUICK', null::text, 'Kerja dari kafe atau dari rumah?', 'Dari kafe', 'Dari rumah'),
      ('QUICK', null::text, 'Pelihara kucing atau anjing?', 'Pelihara kucing', 'Pelihara anjing'),
      ('QUICK', null::text, 'Baju warna pastel atau monokrom?', 'Warna pastel', 'Monokrom'),
      ('QUICK', null::text, 'Belanja online atau ke toko langsung?', 'Belanja online', 'Ke toko langsung'),
      ('QUICK', null::text, 'Olahraga pagi atau olahraga sore?', 'Olahraga pagi', 'Olahraga sore'),
      ('QUICK', null::text, 'Sarapan berat atau ngopi doang?', 'Sarapan berat', 'Ngopi doang'),
      ('QUICK', null::text, 'Baca buku cetak atau e-book?', 'Buku cetak', 'Baca e-book'),
      ('QUICK', null::text, 'Langsung telepon atau janjian dulu lewat chat?', 'Langsung telepon', 'Janjian dulu'),
      ('QUICK', null::text, 'Makan pedas banget atau gurih kalem?', 'Pedas banget', 'Gurih kalem'),
      ('QUICK', null::text, 'Cuaca hujan gerimis atau cerah berangin?', 'Hujan gerimis', 'Cerah berangin'),
      ('QUICK', null::text, 'Main board game atau video game?', 'Board game', 'Video game'),
      ('QUICK', null::text, 'Minum air es atau air suhu ruang?', 'Air es', 'Suhu ruang'),
      ('QUICK', null::text, 'Pakai sepatu kets atau sandal santai?', 'Sepatu kets', 'Sandal santai'),
      ('QUICK', null::text, 'Foto candid atau pose rapi?', 'Foto candid', 'Pose rapi'),
      ('QUICK', null::text, 'Nongkrong di warkop atau coffee shop?', 'Di warkop', 'Coffee shop'),
      ('QUICK', null::text, 'Bangun sekali alarm atau pencet snooze dulu?', 'Sekali alarm', 'Pencet snooze'),
      -- STUDY_CASE (30)
      ('STUDY_CASE', 'Sabtu pagi turun hujan rintik-rintik dan nggak ada agenda mendesak seharian. Kamar masih hangat dan wangi kopi dari dapur baru tercium.', 'Gaya menghabiskan pagi yang paling kamu pilih?', 'Tarik selimut lagi sambil maraton tontonan favorit sampai siang', 'Bikin sarapan hangat lalu duduk santai menikmati suara hujan'),
      ('STUDY_CASE', 'Lagi capek banget pulang kerja dan perut sudah keroncongan. Di kulkas ada bahan masak lengkap, tapi aplikasi pesan antar lagi banyak diskon.', 'Malam ini kamu cenderung pilih yang mana?', 'Pesan makanan favorit biar langsung istirahat tanpa cuci piring', 'Masak menu simpel sendiri karena lebih puas dan rasanya pas'),
      ('STUDY_CASE', 'Akhir pekan akhirnya tiba setelah minggu yang padat. Teman-teman ngajak nongkrong rame-rame, padahal kasur di kamar juga memanggil.', 'Kamu lebih condong ke rencana yang mana?', 'Ikut kumpul santai bareng teman biar pikiran segar lagi', 'Ambil waktu tenang di rumah buat recharge energi sendirian'),
      ('STUDY_CASE', 'Kamu baru dapat voucher belanja lumayan besar yang cuma berlaku hari ini. Di wishlist ada barang kebutuhan harian dan satu barang lucu impian.', 'Voucher itu bakal kamu pakai buat apa?', 'Beli barang lucu yang sudah lama bikin senyum tiap lihat fotonya', 'Beli kebutuhan rutin supaya uang bulanan lebih aman dan lega'),
      ('STUDY_CASE', 'Lagi ngerjain tugas penting di rumah tapi fokus mulai buyar. Kamu butuh suasana baru biar semangat balik lagi sebelum sore.', 'Cara balikin fokus yang paling cocok buat kamu?', 'Pindah ke coffee shop terdekat sambil pesan minuman dingin favorit', 'Berbenah meja sebentar lalu lanjut kerja dengan playlist santai'),
      ('STUDY_CASE', 'Malam-malam jam sebelas tiba-tiba lapar lagi padahal sudah makan malam. Di dapur ada mie instan, sementara di kulkas ada buah potong dingin.', 'Camilan tengah malam pilihanmu yang mana?', 'Rebus mie instan pakai telur biar kenyang dan tidurnya pulas', 'Ambil buah potong segar biar perut nyaman tanpa kekenyangan'),
      ('STUDY_CASE', 'Kamu lagi antre panjang di tempat makan viral yang katanya enak banget, padahal di sebelahnya ada warung langganan yang langsung dapat kursi.', 'Biasanya kamu bakal ambil keputusan apa?', 'Tetap sabar antre karena penasaran banget sama rasanya', 'Pindah ke warung langganan biar cepat makan tanpa pegal berdiri'),
      ('STUDY_CASE', 'Pagi ini kamu bangun tiga puluh menit lebih awal dari jadwal biasanya. Udara masih sejuk dan suasana rumah belum ramai.', 'Waktu ekstra itu paling enak dipakai buat apa?', 'Jalan kaki keliling komplek sambil menghirup udara pagi segar', 'Rebahan santai sambil scroll ponsel dan minum air hangat'),
      ('STUDY_CASE', 'Kamu lagi pilih tempat duduk di kafe yang agak ramai buat kerja atau ngobrol santai. Tersisa dua meja kosong yang sama-sama nyaman.', 'Meja mana yang langsung kamu incar?', 'Pojok dekat jendela biar bisa lihat pemandangan luar sambil santai', 'Area dalam dekat colokan supaya baterai gadget aman terus'),
      ('STUDY_CASE', 'Lagi santai bareng di ruang keluarga dan mau pilih tontonan untuk malam ini. Ada film komedi ringan baru dan film thriller penuh teka-teki.', 'Suasana hati kamu biasanya pilih genre mana?', 'Komedi ringan supaya bisa ketawa lepas tanpa mikir terlalu berat', 'Thriller penuh misteri biar seru nebak-nebak alur ceritanya'),
      ('STUDY_CASE', 'Handphone kamu tiba-tiba penuh notifikasi grup kerja dan obrolan teman saat lagi libur. Kamu pengin tetap sopan tapi juga butuh tenang.', 'Kebiasaan kamu menghadapi situasi ini gimana?', 'Balas cepat yang penting dulu biar pikiran nggak kepikiran terus', 'Aktifkan mode senyap dulu lalu balas semua saat santai sore'),
      ('STUDY_CASE', 'Lagi beres-beres lemari baju di akhir bulan dan nemu banyak pakaian lama yang masih bagus tapi sudah jarang dipakai setahun terakhir.', 'Langkah yang paling sering kamu pilih?', 'Langsung pisahkan buat disumbangkan biar lemari jadi lebih lega', 'Simpan dulu beberapa yang berkesan siapa tahu nanti kepakai lagi'),
      ('STUDY_CASE', 'Sore-sore cuaca mendung enak banget buat ngemil. Di dekat rumah ada penjual gorengan hangat dan toko roti manis yang baru keluar oven.', 'Kamu bakal meluncur ke tempat yang mana?', 'Beli gorengan hangat lengkap dengan cabai rawit buat teman ngeteh', 'Beli roti manis lembut yang wanginya bikin suasana sore hangat'),
      ('STUDY_CASE', 'Kamu lagi belanja bulanan di supermarket dan lihat merek camilan baru yang kemasannya menarik, sementara merek favorit lama ada di sebelahnya.', 'Biasanya tanganmu refleks ambil yang mana?', 'Coba merek baru karena seru banget eksplor rasa yang belum pernah', 'Ambil merek favorit lama yang rasanya sudah pasti cocok di lidah'),
      ('STUDY_CASE', 'Kamar kamu lagi pengin ditata ulang biar makin betah. Kamu cuma punya waktu satu sore buat bikin perubahan yang paling kerasa.', 'Bagian mana yang bakal kamu utamakan dulu?', 'Ganti sprei dan tambah lampu hangat biar suasana kamar makin cozy', 'Rapikan meja dan rak barang supaya ruangan kelihatan luas banget'),
      ('STUDY_CASE', 'Hari Minggu sore biasanya bikin kepikiran hari Senin. Kamu pengin menutup akhir pekan dengan kegiatan yang bikin hati tetap tenang.', 'Ritual Minggu sore andalanmu yang mana?', 'Siapkan baju dan jadwal pekan depan biar Senin pagi lebih santai', 'Nikmati sisa libur tanpa mikir kerjaan sama sekali sampai malam'),
      ('STUDY_CASE', 'Lagi pengin olahraga ringan biar badan nggak kaku setelah duduk lama. Cuaca di luar cerah, tapi video workout di rumah juga gampang diikuti.', 'Pilihan gerak badan yang lebih kamu suka?', 'Keluar rumah buat jogging santai atau sepedaan sambil lihat sekitar', 'Gelar matras di kamar dan ikuti panduan stretching lewat video'),
      ('STUDY_CASE', 'Kamu mau dengerin audio sambil beres-beres rumah atau nyetir santai. Playlist lagu nostalgia dan episode podcast obrolan seru sama-sama siap.', 'Yang mana yang langsung kamu putar?', 'Putar playlist lagu favorit supaya bisa ikut nyanyi dengan semangat', 'Dengerin podcast obrolan santai biar berasa ada teman ngobrol'),
      ('STUDY_CASE', 'Ada acara ulang tahun teman dekat dan kamu mau siapkan kado. Kamu bingung antara bikin kejutan langsung atau tanya pelan-pelan apa yang lagi dibutuhkan.', 'Gaya kasih kado kamu biasanya gimana?', 'Pilih sendiri diam-diam biar momen buka kadonya penuh kejutan', 'Cari tahu barang yang lagi dibutuhkan supaya pasti kepakai terus'),
      ('STUDY_CASE', 'Ponsel kamu baterainya tinggal lima belas persen saat lagi santai di rumah, sementara charger ada di ruang sebelah yang agak jauh.', 'Reaksi jujur kamu biasanya yang mana?', 'Langsung berdiri ambil charger biar hati tenang lihat baterai penuh', 'Tetap rebahan sampai baterai hampir habis baru gerak ambil charger'),
      ('STUDY_CASE', 'Kamu lagi coba resep baru di dapur untuk makan siang. Ada bahan yang kurang satu macam, tapi rasanya masih bisa diakali dengan bumbu lain.', 'Gaya masak kamu saat kejadian gini?', 'Langsung improvisasi pakai bumbu yang ada di dapur biar praktis', 'Keluar sebentar beli bahan yang kurang biar rasanya sesuai resep'),
      ('STUDY_CASE', 'Lagi pengin minum sesuatu yang segar di siang hari yang panas banget. Di depan ada kedai es kopi kekinian dan penjual jus buah segar.', 'Pilihan minuman siang bolong versi kamu?', 'Pesan es kopi susu manis biar mata melek dan semangat balik lagi', 'Pesan jus buah segar tanpa banyak gula biar badan terasa ringan'),
      ('STUDY_CASE', 'Kamu baru beli buku atau game baru yang sudah lama ditunggu. Malam ini kamu punya waktu luang dua jam sebelum jam tidur biasanya.', 'Bagaimana cara kamu menikmatinya?', 'Langsung gas maraton sampai larut mumpung lagi seru-serunya', 'Nikmati pelan-pelan sejam dulu biar tidurnya tetap tepat waktu'),
      ('STUDY_CASE', 'Lagi jalan di mal dan ketemu tempat foto box lucu yang lagi sepi. Kamu lagi pakai baju santai banget hari itu tanpa dandan ribet.', 'Kamu bakal tetap masuk atau lewat aja?', 'Langsung masuk foto box karena momen spontan justru paling seru', 'Tunggu lain kali pas baju dan rambut lagi rapi buat kenang-kenangan'),
      ('STUDY_CASE', 'Pagi-pagi sebelum mulai aktivitas, kamu punya waktu lima belas menit buat bersiap. Meja kerja masih sedikit berantakan dari kemarin malam.', 'Apa yang kamu lakukan lebih dulu?', 'Rapikan meja dulu biar kepala ikut jernih sebelum mulai aktivitas', 'Langsung mulai kerjakan prioritas utama dan beres-beres belakangan'),
      ('STUDY_CASE', 'Di rumah lagi ada waktu kosong bareng pasangan atau teman. Kalian pengin bikin minuman sendiri buat nemenin ngobrol santai sore.', 'Menu minuman rumahan mana yang kamu usulkan?', 'Racik es teh lemon atau mocktail segar pakai es batu melimpah', 'Seduh cokelat hangat atau teh susu biar suasananya makin akrab'),
      ('STUDY_CASE', 'Kamu lagi memilih kafe buat merayakan pencapaian kecil pekan ini. Ada tempat dessert cantik yang tenang dan tempat makan hangat yang ramai.', 'Suasana perayaan kecil mana yang kamu pilih?', 'Tempat dessert tenang buat ngobrol pelan sambil makan kue manis', 'Tempat makan ramai dengan menu porsi besar biar puas dan meriah'),
      ('STUDY_CASE', 'Kalau lagi dapat hari libur mendadak di tengah minggu, kamu pengin memakainya sebaik mungkin biar nggak cuma lewat begitu saja.', 'Rencana dadakan mana yang paling menggoda?', 'Keluar rumah buat me time ke toko buku atau kafe favorit sendirian', 'Di rumah seharian buat tidur siang panjang dan masak enak sendiri'),
      ('STUDY_CASE', 'Kamu mau mencatat ide penting atau daftar belanjaan mingguan. Di meja ada buku catatan kertas yang lucu dan ponsel dengan aplikasi catatan.', 'Alat catat mana yang paling bikin kamu nyaman?', 'Tulis tangan di buku catatan karena lebih berasa nyata dan rapi', 'Ketik di aplikasi ponsel biar gampang dicari kapan pun lagi di jalan'),
      ('STUDY_CASE', 'Malam sebelum tidur, kamu pengin bikin pikiran tenang setelah hari yang panjang. Lampu kamar sudah redup dan suasana rumah sudah sepi.', 'Kebiasaan pengantar tidur pilihanmu yang mana?', 'Dengerin musik pelan atau suara hujan sambil pejamkan mata santai', 'Ngobrol ringan atau baca beberapa halaman buku sampai mulai mengantuk')
    ) as t(style, ctx, prompt, c1, c2)
  loop
    if exists (select 1 from public.questions where category_id = v_cat and text = v_item.prompt) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null::text, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, false),
      (v_q, 2, v_item.c2, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

-- 2. Date & Travel (PREFERENCE: 30 Quick + 30 Study Case)
do $$
declare
  v_cat uuid;
  v_q uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'date-travel';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK (30)
      ('QUICK', null::text, 'Pantai atau gunung?', 'Pantai', 'Gunung'),
      ('QUICK', null::text, 'Trip penuh itinerary atau spontan aja?', 'Full itinerary', 'Spontan aja'),
      ('QUICK', null::text, 'Staycation di hotel atau glamping di alam?', 'Staycation hotel', 'Glamping di alam'),
      ('QUICK', null::text, 'Naik kereta api atau pesawat terbang?', 'Naik kereta api', 'Naik pesawat'),
      ('QUICK', null::text, 'Road trip pakai mobil atau motoran santai?', 'Road trip mobil', 'Motoran santai'),
      ('QUICK', null::text, 'Liburan ke kota besar atau desa tenang?', 'Kota besar', 'Desa tenang'),
      ('QUICK', null::text, 'Kejar sunrise pagi atau nikmati sunset sore?', 'Kejar sunrise', 'Nikmati sunset'),
      ('QUICK', null::text, 'Kulineran kaki lima atau restoran fancy?', 'Kaki lima', 'Restoran fancy'),
      ('QUICK', null::text, 'Nonton bioskop atau konser musik live?', 'Nonton bioskop', 'Konser musik live'),
      ('QUICK', null::text, 'Kencan ke museum atau taman hiburan?', 'Ke museum', 'Taman hiburan'),
      ('QUICK', null::text, 'Piknik di taman atau nongkrong di kafe?', 'Piknik di taman', 'Nongkrong di kafe'),
      ('QUICK', null::text, 'Bawa koper rapi atau ransel ringkas?', 'Koper rapi', 'Ransel ringkas'),
      ('QUICK', null::text, 'Liburan musim dingin atau musim panas?', 'Musim dingin', 'Musim panas'),
      ('QUICK', null::text, 'Keliling kota jalan kaki atau sewa kendaraan?', 'Jalan kaki', 'Sewa kendaraan'),
      ('QUICK', null::text, 'Beli oleh-oleh makanan atau suvenir unik?', 'Oleh-oleh makanan', 'Suvenir unik'),
      ('QUICK', null::text, 'Kencan malam Minggu atau Minggu pagi?', 'Malam Minggu', 'Minggu pagi'),
      ('QUICK', null::text, 'Foto di spot ikonik atau cari hidden gem?', 'Spot ikonik', 'Cari hidden gem'),
      ('QUICK', null::text, 'Main ke akuarium atau kebun binatang?', 'Ke akuarium', 'Kebun binatang'),
      ('QUICK', null::text, 'Kencan masak bareng atau ikut kelas pottery?', 'Masak bareng', 'Kelas pottery'),
      ('QUICK', null::text, 'Duduk dekat jendela atau lorong pesawat?', 'Dekat jendela', 'Dekat lorong'),
      ('QUICK', null::text, 'Wisata sejarah atau wisata belanja?', 'Wisata sejarah', 'Wisata belanja'),
      ('QUICK', null::text, 'Nginap di vila pantai atau kabin kayu?', 'Vila pantai', 'Kabin kayu'),
      ('QUICK', null::text, 'Kencan main bowling atau karaoke bareng?', 'Main bowling', 'Karaoke bareng'),
      ('QUICK', null::text, 'Liburan singkat tapi sering atau lama jarang?', 'Singkat tapi sering', 'Lama tapi jarang'),
      ('QUICK', null::text, 'Pergi ke pasar malam atau pameran seni?', 'Pasar malam', 'Pameran seni'),
      ('QUICK', null::text, 'Snorkeling di laut atau trekking air terjun?', 'Snorkeling laut', 'Trekking air terjun'),
      ('QUICK', null::text, 'Kencan sore sepedaan atau jalan santai?', 'Sepedaan sore', 'Jalan santai'),
      ('QUICK', null::text, 'Makan malam di rooftop atau pinggir pantai?', 'Makan di rooftop', 'Pinggir pantai'),
      ('QUICK', null::text, 'Packing jauh hari atau malam sebelum berangkat?', 'Packing jauh hari', 'Malam sebelumnya'),
      ('QUICK', null::text, 'Liburan berdua aja atau bareng geng teman?', 'Berdua aja', 'Bareng geng teman'),
      -- STUDY_CASE (30)
      ('STUDY_CASE', 'Kalian sudah merencanakan kencan piknik di taman sore ini, tapi dua jam sebelum berangkat hujan deras turun dan belum ada tanda reda.', 'Rencana cadangan mana yang paling seru buat kamu?', 'Ubah jadi piknik dalam kamar pakai camilan enak dan film favorit', 'Tetap keluar cari kafe hangat dekat jendela buat ngobrol lama'),
      ('STUDY_CASE', 'Saat liburan ke kota baru, jadwal hari pertama masih longgar setelah check-in hotel siang hari. Badan masih segar dan cuaca cerah banget.', 'Aktivitas pertama yang paling pengin kamu lakukan?', 'Langsung jalan kaki keliling sekitar hotel sambil cari jajan lokal', 'Istirahat santai dulu di kamar sambil nikmati fasilitas hotel'),
      ('STUDY_CASE', 'Pesawat menuju destinasi liburan mengalami penundaan dua jam di bandara. Kalian sudah melewati pemeriksaan dan punya cukup waktu menunggu.', 'Cara paling asyik menghabiskan waktu tunggu di bandara?', 'Keliling cari kopi enak sambil ngobrol dan rencanakan spot makan', 'Cari kursi tenang dekat colokan buat nonton atau main gim bareng'),
      ('STUDY_CASE', 'Kalian lagi road trip lewat jalur pesisir yang pemandangannya indah banget. Di depan ada warung kelapa muda sepi dan spot foto populer yang ramai.', 'Kalau cuma sempat berhenti sekali, kamu pilih mana?', 'Mampir warung kelapa muda sepi buat duduk santai lihat ombak', 'Singgah di spot foto ikonik biar dapat dokumentasi liburan keren'),
      ('STUDY_CASE', 'Hari ini kalian merayakan momen spesial dan ingin makan malam berdua. Anggarannya sama untuk restoran dengan pemandangan kota atau masak menu spesial di rumah.', 'Gaya perayaan mana yang lebih bikin hatimu hangat?', 'Dandan rapi dan makan malam di restoran dengan suasana romantis', 'Belanja bahan bareng lalu masak menu spesial dengan lilin di rumah'),
      ('STUDY_CASE', 'Saat jalan-jalan di kota asing, sinyal internet sempat hilang di tengah gang penuh toko lokal yang menarik dan belum ada di peta wisata.', 'Apa yang biasanya langsung kamu usulkan?', 'Jalan terus eksplor gang kecilnya karena sering nemu tempat unik', 'Cari kafe terdekat buat dapat Wi-Fi lalu kembali ke jalur utama'),
      ('STUDY_CASE', 'Kalian dapat kesempatan libur panjang empat hari di akhir bulan. Ada pilihan terbang ke satu kota baru atau road trip santai ke daerah pegunungan dekat.', 'Opsi liburan mana yang paling menggoda buat kamu?', 'Terbang ke kota baru biar suasana dan kulinernya beda total', 'Road trip ke pegunungan biar santai tanpa buru-buru ke bandara'),
      ('STUDY_CASE', 'Di hari terakhir liburan sebelum pulang besok pagi, kalian masih punya satu malam bebas. Kaki agak pegal tapi hati masih pengin nikmati suasana kota.', 'Malam penutup liburan versi idealmu gimana?', 'Makan malam santai di tempat favorit lalu jalan pelan beli oleh-oleh', 'Balik ke penginapan lebih awal buat pesan makanan dan packing tenang'),
      ('STUDY_CASE', 'Lagi kencan akhir pekan dan kalian sama-sama bingung mau makan apa. Di dekat sini ada pasar kuliner malam yang ramai dan bistro tenang di sudut jalan.', 'Pilihan tempat makan malam ini yang mana?', 'Keliling pasar kuliner malam biar bisa cicip banyak jajan berbeda', 'Duduk nyaman di bistro tenang biar bisa ngobrol tanpa teriak'),
      ('STUDY_CASE', 'Kalian mau pesan penginapan untuk liburan tiga malam di Bali. Ada pilihan hotel strategis di tengah keramaian dan vila tenang agak jauh dari pusat kota.', 'Tipe penginapan mana yang bakal kamu pilih?', 'Hotel strategis supaya gampang jalan kaki cari makan kapan saja', 'Vila tenang di pinggiran biar pagi hari bisa bangun dengan damai'),
      ('STUDY_CASE', 'Sore ini kalian kencan di kota sendiri tanpa rencana tetap. Tiba-tiba lewat galeri seni indie yang gratis masuk dan taman bermain arcade yang meriah.', 'Kalian bakal belok ke tempat yang mana dulu?', 'Masuk galeri seni buat lihat karya unik sambil foto-foto estetik', 'Masuk arcade buat adu skor main capit boneka dan balapan seru'),
      ('STUDY_CASE', 'Saat liburan ke pantai, teman perjalananmu nawarin dua kegiatan pagi: ikut tur perahu ke pulau kecil atau duduk santai baca buku di pinggir pantai.', 'Pagi di pantai yang paling kamu tunggu-tunggu?', 'Ikut tur perahu ke pulau kecil buat snorkeling dan lihat ikan', 'Duduk santai di kursi pantai sambil dengerin ombak tanpa jadwal'),
      ('STUDY_CASE', 'Kalian lagi siap-siap jalan buat kencan seharian dari pagi sampai malam. Cuaca diprediksi cerah siang hari tapi bisa dingin saat malam.', 'Gaya outfit kencan andalanmu yang mana?', 'Pakai baju paling rapi dan estetik biar foto kencannya maksimal', 'Pakai baju santai dan sepatu paling nyaman biar kuat jalan jauh'),
      ('STUDY_CASE', 'Waktu lagi liburan bareng, kalian nemu kelas singkat dua jam yang unik: bikin keramik dari tanah liat atau kelas masak makanan khas daerah setempat.', 'Workshop liburan mana yang paling bikin penasaran?', 'Ikut kelas keramik biar bisa bawa pulang gelas buatan tangan sendiri', 'Ikut kelas masak lokal supaya resepnya bisa dicoba lagi di rumah'),
      ('STUDY_CASE', 'Kalian baru sampai di penginapan pegunungan yang udaranya dingin banget. Matahari baru terbenam dan kabut mulai turun di halaman belakang.', 'Kegiatan malam pertama yang paling pas buat kamu?', 'Nyalakan api unggun kecil sambil bakar jagung dan ngobrol hangat', 'Seduh teh manis hangat di dalam ruangan sambil main kartu bareng'),
      ('STUDY_CASE', 'Lagi merencanakan liburan ke luar negeri pertama kali bersama. Kalian punya jatah tujuh hari dan ingin perjalanan terasa berkesan tanpa kelelahan.', 'Pola perjalanan mana yang lebih kamu sukai?', 'Fokus di satu kota saja supaya bisa menikmati tiap sudutnya pelan', 'Kunjungi dua atau tiga kota sekaligus biar pengalamannya beragam'),
      ('STUDY_CASE', 'Kencan Minggu pagi kalian dimulai jam delapan setelah olahraga ringan. Perut mulai lapar dan ada dua pilihan tempat sarapan yang sama-sama enak.', 'Tempat sarapan kencan mana yang kamu pilih?', 'Warung bubur atau lontong sayur legendaris yang ramai dan hangat', 'Kafe roti dan kopi dengan suasana terang buat duduk santai lama'),
      ('STUDY_CASE', 'Saat lagi di tempat wisata yang pemandangannya luar biasa bagus, kalian bawa kamera dan ponsel dengan memori masih lega banget.', 'Cara kamu mengabadikan momen liburan biasanya gimana?', 'Ambil banyak foto dan video seru biar nanti bisa jadi vlog kenangan', 'Cukup ambil beberapa foto penting lalu nikmati pemandangannya langsung'),
      ('STUDY_CASE', 'Kalian mau bikin kencan tematik di rumah pada malam Jumat. Dua ide muncul: bikin malam bioskop lengkap dengan popcorn atau malam adu masak kreatif.', 'Ide kencan rumahan mana yang langsung kamu setujui?', 'Bikin bioskop mini di ruang tamu dengan lampu redup dan popcorn', 'Adu kreatif bikin pizza atau pasta sendiri lalu cicipin bareng'),
      ('STUDY_CASE', 'Saat traveling naik kereta jarak jauh selama enam jam, kalian duduk berdampingan dekat jendela dengan pemandangan sawah dan pegunungan.', 'Cara paling seru menikmati perjalanan kereta ini?', 'Ngobrol santai sambil ngemil dan lihat pemandangan sepanjang jalan', 'Pasang earphone dengerin musik sambil tidur siang nyenyak di kursi'),
      ('STUDY_CASE', 'Di destinasi liburan, ada pasar tradisional pagi yang buka jam enam dan pasar malam penuh lampu warna-warni yang baru ramai jam delapan malam.', 'Kalau cuma bisa datang ke satu pasar, pilih mana?', 'Bangun pagi ke pasar tradisional buat cari jajanan pasar segar', 'Santai sore lalu jalan ke pasar malam sambil cari camilan hangat'),
      ('STUDY_CASE', 'Kalian lagi jalan-jalan di kota tua penuh bangunan bersejarah. Ada pilihan ikut tur pemandu lokal atau jalan bebas sambil baca info sendiri.', 'Gaya jelajah kota tua yang paling cocok buatmu?', 'Ikut tur pemandu lokal biar dapat cerita unik di balik tiap gedung', 'Jalan bebas sesuai ritme sendiri biar bisa berhenti foto kapan aja'),
      ('STUDY_CASE', 'Menjelang akhir tahun, kalian pengin rayakan pergantian tahun dengan suasana baru. Ada pilihan lihat kembang api di pusat kota atau kabur ke vila sepi.', 'Malam tahun baru impianmu yang mana?', 'Ikut meramaikan suasana pusat kota dan hitung mundur bareng keramaian', 'Rayakan tenang di vila sepi sambil bakar-bakar dan refleksi setahun'),
      ('STUDY_CASE', 'Kalian nemu tempat staycation yang punya kolam renang menghadap bukit hijau. Pagi hari airnya masih agak dingin tapi pemandangannya juara banget.', 'Begitu bangun pagi di sana, kamu pilih ngapain?', 'Langsung nyebur berenang pagi biar badan segar dan dapat foto keren', 'Pesan sarapan ke balkon sambil lihat kabut tipis di atas bukit'),
      ('STUDY_CASE', 'Lagi kencan ke toko buku besar di sore hari yang tenang. Kalian sepakat bikin tantangan kecil biar makin seru sebelum pindah cari makan malam.', 'Tantangan toko buku mana yang pengin kamu mainkan?', 'Saling pilihkan satu buku kejutan yang menurutmu cocok buat pasangan', 'Cari sudut baca tenang lalu tukar cerita soal bab pertama buku pilihan'),
      ('STUDY_CASE', 'Saat road trip pulang dari luar kota, kalian melihat petunjuk arah menuju air terjun tersembunyi yang cuma berjarak dua puluh menit dari jalan utama.', 'Keputusan spontan kamu bakal gimana?', 'Langsung belok mampir sebentar mumpung lewat dan cuaca masih terang', 'Lanjut pulang dulu biar nggak kemalaman dan simpan buat trip berikut'),
      ('STUDY_CASE', 'Kalian mau kasih kejutan kencan akhir pekan untuk satu sama lain secara bergantian. Kali ini giliran kamu yang menentukan temanya dari awal.', 'Tema kencan kejutan mana yang bakal kamu siapkan?', 'Kencan santai penuh nostalgia ke tempat-tempat awal kalian sering main', 'Kencan eksplorasi ke tempat baru yang sama sekali belum pernah dikunjungi'),
      ('STUDY_CASE', 'Waktu lagi beli suvenir di hari terakhir liburan, kamu lihat kartu pos ilustrasi lokal yang manis dan magnet kulkas khas daerah tersebut.', 'Kenang-kenangan perjalanan mana yang lebih kamu suka?', 'Beli kartu pos lokal lalu tulis pesan singkat tentang momen terbaik trip', 'Beli magnet kulkas lucu biar tiap buka kulkas langsung ingat liburannya'),
      ('STUDY_CASE', 'Kalian mau jalan sore di tepi pantai sambil menunggu matahari terbenam. Angin laut cukup kencang dan pasirnya halus banget di kaki.', 'Gaya menikmati sunset di pantai pilihanmu?', 'Lepas alas kaki lalu jalan pelan di pinggir ombak sambil ngobrol', 'Gelar tikar di pasir agak atas sambil minum kelapa muda sampai gelap'),
      ('STUDY_CASE', 'Setelah liburan seru selesai dan koper sudah sampai di rumah, biasanya ada dua kubu soal urusan membereskan barang bawaan.', 'Kamu masuk tim yang mana begitu sampai rumah?', 'Langsung bongkar koper dan pisahkan cucian biar kamar cepat rapi', 'Istirahat dulu semalam dan baru bereskan isi koper besok paginya')
    ) as t(style, ctx, prompt, c1, c2)
  loop
    if exists (select 1 from public.questions where category_id = v_cat and text = v_item.prompt) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null::text, v_item.style, v_item.ctx, v_item.prompt, false)
    returning id into v_q;

    insert into public.choices (question_id, position, text, is_correct) values
      (v_q, 1, v_item.c1, false),
      (v_q, 2, v_item.c2, false);

    update public.questions set is_active = true where id = v_q;
  end loop;
end $$;

-- 3. Animals (DRAW: 30 Quick + 30 Study Case, 0 choices)
do $$
declare
  v_cat uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'animals';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK (30, 1..24 chars)
      ('QUICK', 'Kucing'),
      ('QUICK', 'Gajah'),
      ('QUICK', 'Ikan paus'),
      ('QUICK', 'Kupu-kupu'),
      ('QUICK', 'Bebek'),
      ('QUICK', 'Anjing'),
      ('QUICK', 'Kelinci'),
      ('QUICK', 'Jerapah'),
      ('QUICK', 'Penguin'),
      ('QUICK', 'Kura-kura'),
      ('QUICK', 'Gurita'),
      ('QUICK', 'Burung hantu'),
      ('QUICK', 'Lebah'),
      ('QUICK', 'Panda'),
      ('QUICK', 'Singa'),
      ('QUICK', 'Kepiting'),
      ('QUICK', 'Lumba-lumba'),
      ('QUICK', 'Sapi'),
      ('QUICK', 'Ayam jago'),
      ('QUICK', 'Siput'),
      ('QUICK', 'Kodok'),
      ('QUICK', 'Buaya'),
      ('QUICK', 'Flamingo'),
      ('QUICK', 'Koala'),
      ('QUICK', 'Monyet'),
      ('QUICK', 'Domba'),
      ('QUICK', 'Kuda laut'),
      ('QUICK', 'Landak'),
      ('QUICK', 'Hiu'),
      ('QUICK', 'Bintang laut'),
      -- STUDY_CASE (30, 25..90 chars)
      ('STUDY_CASE', 'Kucing tidur melingkar di atas bantal empuk'),
      ('STUDY_CASE', 'Bebek berenang di kolam diikuti tiga anaknya'),
      ('STUDY_CASE', 'Gajah menyemprotkan air dari belalainya'),
      ('STUDY_CASE', 'Panda duduk santai sambil mengunyah bambu'),
      ('STUDY_CASE', 'Penguin meluncur ceria di atas salju putih'),
      ('STUDY_CASE', 'Kupu-kupu hinggap di atas bunga mekar'),
      ('STUDY_CASE', 'Anjing kecil berlari mengejar bola tenis'),
      ('STUDY_CASE', 'Kelinci memegang wortel besar dengan dua kaki'),
      ('STUDY_CASE', 'Burung hantu bertengger di dahan saat malam'),
      ('STUDY_CASE', 'Ikan paus menyemburkan air di tengah laut'),
      ('STUDY_CASE', 'Kura-kura berjalan pelan membawa apel di punggung'),
      ('STUDY_CASE', 'Jerapah menjulurkan leher makan daun di pohon'),
      ('STUDY_CASE', 'Kodok duduk di daun teratai sambil bernyanyi'),
      ('STUDY_CASE', 'Lebah terbang mengelilingi sarang madu'),
      ('STUDY_CASE', 'Lumba-lumba melompat tinggi melewati ombak'),
      ('STUDY_CASE', 'Kucing memakai kacamata hitam dan topi pantai'),
      ('STUDY_CASE', 'Gurita memegang cangkir kopi dengan tentakelnya'),
      ('STUDY_CASE', 'Kepiting berjalan miring di pasir pantai'),
      ('STUDY_CASE', 'Monyet bergelantungan sambil memegang pisang'),
      ('STUDY_CASE', 'Koala memeluk batang pohon sambil mengantuk'),
      ('STUDY_CASE', 'Flamingo berdiri satu kaki di tepi danau'),
      ('STUDY_CASE', 'Domba berbulu tebal melompati pagar kayu'),
      ('STUDY_CASE', 'Siput membawa rumah cangkang berhias bintang'),
      ('STUDY_CASE', 'Singa menguap lebar di bawah pohon rindang'),
      ('STUDY_CASE', 'Ayam jago berkokok pagi di atas pagar bambu'),
      ('STUDY_CASE', 'Sapi makan rumput segar di padang hijau'),
      ('STUDY_CASE', 'Landak kecil berjalan membawa stroberi merah'),
      ('STUDY_CASE', 'Kucing mengintip dari dalam kardus belanja'),
      ('STUDY_CASE', 'Anjing duduk manis memakai syal rajut hangat'),
      ('STUDY_CASE', 'Dua ikan mas berenang berputar di akuarium')
    ) as t(style, prompt)
  loop
    if exists (select 1 from public.questions where category_id = v_cat and text = v_item.prompt) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null::text, v_item.style, null::text, v_item.prompt, true);
  end loop;
end $$;

-- 4. Plants (DRAW: 30 Quick + 30 Study Case, 0 choices)
do $$
declare
  v_cat uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'plants';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK (30, 1..24 chars)
      ('QUICK', 'Bunga matahari'),
      ('QUICK', 'Kaktus'),
      ('QUICK', 'Pohon kelapa'),
      ('QUICK', 'Jamur'),
      ('QUICK', 'Semangka'),
      ('QUICK', 'Bunga mawar'),
      ('QUICK', 'Bunga tulip'),
      ('QUICK', 'Nanas'),
      ('QUICK', 'Stroberi'),
      ('QUICK', 'Pisang'),
      ('QUICK', 'Apel'),
      ('QUICK', 'Anggur'),
      ('QUICK', 'Wortel'),
      ('QUICK', 'Jagung'),
      ('QUICK', 'Alpukat'),
      ('QUICK', 'Pohon cemara'),
      ('QUICK', 'Bambu'),
      ('QUICK', 'Bunga teratai'),
      ('QUICK', 'Bunga sakura'),
      ('QUICK', 'Daun monstera'),
      ('QUICK', 'Ceri'),
      ('QUICK', 'Lemon'),
      ('QUICK', 'Brokoli'),
      ('QUICK', 'Labu'),
      ('QUICK', 'Cabai merah'),
      ('QUICK', 'Kelapa muda'),
      ('QUICK', 'Bawang merah'),
      ('QUICK', 'Tomat'),
      ('QUICK', 'Pohon beringin'),
      ('QUICK', 'Bunga dandelion'),
      -- STUDY_CASE (30, 25..90 chars)
      ('STUDY_CASE', 'Kaktus kecil di pot tersenyum kena matahari'),
      ('STUDY_CASE', 'Pohon kelapa tumbuh miring di pulau kecil'),
      ('STUDY_CASE', 'Bunga matahari tinggi menghadap langit cerah'),
      ('STUDY_CASE', 'Dua jamur merah berbintik di bawah pohon'),
      ('STUDY_CASE', 'Potongan semangka segar di atas piring bulat'),
      ('STUDY_CASE', 'Buket bunga tulip diikat pita manis'),
      ('STUDY_CASE', 'Nanas memakai kacamata hitam di tepi pantai'),
      ('STUDY_CASE', 'Tanaman gantung menjuntai di dekat jendela'),
      ('STUDY_CASE', 'Kelapa muda dengan sedotan payung kecil'),
      ('STUDY_CASE', 'Bunga teratai mekar mengapung di atas kolam'),
      ('STUDY_CASE', 'Pohon apel penuh buah merah di bukit hijau'),
      ('STUDY_CASE', 'Tiga stroberi segar di dalam keranjang rotan'),
      ('STUDY_CASE', 'Alpukat dibelah dua terlihat bijinya bulat'),
      ('STUDY_CASE', 'Ranting bunga sakura berguguran ditiup angin'),
      ('STUDY_CASE', 'Pohon cemara tertutup salju di malam berbintang'),
      ('STUDY_CASE', 'Wortel baru dicabut dari tanah kebun'),
      ('STUDY_CASE', 'Daun monstera besar di dalam vas keramik'),
      ('STUDY_CASE', 'Tangkai ceri kembar dengan daun hijau kecil'),
      ('STUDY_CASE', 'Bunga dandelion tertiup angin sore yang sejuk'),
      ('STUDY_CASE', 'Kebun mini berisi tiga pot kaktus berbeda'),
      ('STUDY_CASE', 'Jagung manis dikupas setengah di atas meja'),
      ('STUDY_CASE', 'Bunga mawar tunggal di dalam gelas bening'),
      ('STUDY_CASE', 'Labu besar di ladang dengan daun merambat'),
      ('STUDY_CASE', 'Rumpun bambu tinggi di tepi jalan setapak'),
      ('STUDY_CASE', 'Irisan lemon segar masuk ke gelas air dingin'),
      ('STUDY_CASE', 'Pohon rindang dengan ayunan tali di dahannya'),
      ('STUDY_CASE', 'Tunas kecil tumbuh dari cangkang telur'),
      ('STUDY_CASE', 'Setandan pisang matang menggantung di pohon'),
      ('STUDY_CASE', 'Bunga lavender tersusun rapi dalam vas tinggi'),
      ('STUDY_CASE', 'Taman bunga warna-warni di depan rumah kecil')
    ) as t(style, prompt)
  loop
    if exists (select 1 from public.questions where category_id = v_cat and text = v_item.prompt) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null::text, v_item.style, null::text, v_item.prompt, true);
  end loop;
end $$;

-- 5. Objects (DRAW: 30 Quick + 30 Study Case, 0 choices)
do $$
declare
  v_cat uuid;
  v_item record;
begin
  select id into v_cat from public.categories where slug = 'objects';
  if v_cat is null then
    return;
  end if;

  for v_item in
    select * from (values
      -- QUICK (30, 1..24 chars)
      ('QUICK', 'Payung'),
      ('QUICK', 'Sepeda'),
      ('QUICK', 'Cangkir kopi'),
      ('QUICK', 'Kacamata'),
      ('QUICK', 'Balon'),
      ('QUICK', 'Kamera'),
      ('QUICK', 'Gitar'),
      ('QUICK', 'Jam weker'),
      ('QUICK', 'Ransel'),
      ('QUICK', 'Es krim cone'),
      ('QUICK', 'Kue ulang tahun'),
      ('QUICK', 'Lampu meja'),
      ('QUICK', 'Perahu kertas'),
      ('QUICK', 'Layang-layang'),
      ('QUICK', 'Headphone'),
      ('QUICK', 'Bantal guling'),
      ('QUICK', 'Kunci rumah'),
      ('QUICK', 'Surat cinta'),
      ('QUICK', 'Botol minum'),
      ('QUICK', 'Topi pantai'),
      ('QUICK', 'Sendok dan garpu'),
      ('QUICK', 'Televisi retro'),
      ('QUICK', 'Tenda kemah'),
      ('QUICK', 'Skateboard'),
      ('QUICK', 'Lilin aromaterapi'),
      ('QUICK', 'Cermin tangan'),
      ('QUICK', 'Buku harian'),
      ('QUICK', 'Pesawat kertas'),
      ('QUICK', 'Piala emas'),
      ('QUICK', 'Bola pantai'),
      -- STUDY_CASE (30, 25..90 chars)
      ('STUDY_CASE', 'Cangkir kopi mengepul di meja dekat jendela'),
      ('STUDY_CASE', 'Sepeda dengan keranjang bunga di setangnya'),
      ('STUDY_CASE', 'Payung terbuka melindungi dari hujan rintik'),
      ('STUDY_CASE', 'Kue ulang tahun menyala tiga lilin kecil'),
      ('STUDY_CASE', 'Tenda kemah berdiri di bawah langit berbintang'),
      ('STUDY_CASE', 'Dua cangkir teh hangat di atas nampan kayu'),
      ('STUDY_CASE', 'Tiga balon warna-warni terbang ke awan'),
      ('STUDY_CASE', 'Jam weker berdering kencang di atas meja tidur'),
      ('STUDY_CASE', 'Perahu kertas berlayar di genangan air hujan'),
      ('STUDY_CASE', 'Kamera retro tergantung di tali leher'),
      ('STUDY_CASE', 'Layang-layang terbang tinggi di langit sore'),
      ('STUDY_CASE', 'Surat cinta tersegel stiker hati warna pink'),
      ('STUDY_CASE', 'Tumpukan buku cerita dengan kacamata di atasnya'),
      ('STUDY_CASE', 'Es krim cone bertumpuk tiga rasa berbeda'),
      ('STUDY_CASE', 'Gitar akustik bersandar manis di sudut sofa'),
      ('STUDY_CASE', 'Lampu tidur menyala hangat di samping bantal'),
      ('STUDY_CASE', 'Ransel liburan penuh stiker kota wisata'),
      ('STUDY_CASE', 'Headphone melingkar rapi di atas buku catatan'),
      ('STUDY_CASE', 'Semangkuk mie hangat dengan sumpit di sampingnya'),
      ('STUDY_CASE', 'Topi pantai lebar dan kacamata di atas tikar'),
      ('STUDY_CASE', 'Lilin aromaterapi menyala di atas tatakan kayu'),
      ('STUDY_CASE', 'Pesawat kertas meluncur melewati jendela kamar'),
      ('STUDY_CASE', 'Koper liburan siap berangkat di dekat pintu'),
      ('STUDY_CASE', 'Botol minum penuh stiker lucu di meja kerja'),
      ('STUDY_CASE', 'Piala emas berkilau di atas rak kayu'),
      ('STUDY_CASE', 'Skateboard bersandar di tembok penuh mural'),
      ('STUDY_CASE', 'Dua tiket bioskop dan seember popcorn manis'),
      ('STUDY_CASE', 'Cermin kecil dikelilingi bintang berkilauan'),
      ('STUDY_CASE', 'Televisi retro menampilkan gambar pelangi'),
      ('STUDY_CASE', 'Gantungan kunci berbentuk awan dan bulan sabit')
    ) as t(style, prompt)
  loop
    if exists (select 1 from public.questions where category_id = v_cat and text = v_item.prompt) then
      continue;
    end if;

    insert into public.questions (category_id, difficulty, style, context, text, is_active)
    values (v_cat, null::text, v_item.style, null::text, v_item.prompt, true);
  end loop;
end $$;

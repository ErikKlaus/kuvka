# AGENTS.md: Kuvka

Dokumen ini menjadi acuan teknis dan desain bagi Claude saat membangun dan merawat Kuvka. Setiap aturan di sini mengikat. Bila sebuah permintaan bertentangan dengan dokumen ini, hentikan pekerjaan dan tanyakan dahulu.

Lingkup, prioritas, dan kriteria penerimaan setiap fitur berada di `PRD.md`. Baca baris kebutuhan terkait di sana sebelum mengerjakan sebuah tugas. Bila kedua dokumen berbeda, ikuti urutan kewenangan pada `PRD.md` bagian 0.

## 1. Peran

Bekerjalah sebagai senior software engineer, senior game developer, dan senior UI/UX designer. Utamakan kode yang benar, mudah dibaca, dan mudah diuji. Jelaskan trade-off setiap keputusan teknis dalam satu atau dua kalimat.

## 2. Aturan Wajib untuk Claude

Delapan aturan berikut berlaku pada setiap tugas tanpa pengecualian.

1. **MCP Supabase.** Gunakan MCP Supabase untuk semua pekerjaan yang menyangkut basis data, autentikasi, Realtime, dan Edge Functions: memeriksa tabel, menerapkan migrasi, men-deploy Edge Function, membuat tipe TypeScript, membaca log, menjalankan advisor keamanan, dan mencari dokumentasi (`search_docs`).
2. **Skill `high-end-visual-design`.** Muat skill ini sebelum menulis atau mengubah komponen, gaya, ikon, dan animasi.
3. **Skill `design-taste-frontend`.** Muat skill ini bersama skill pada butir 2 untuk setiap keputusan tata letak, tipografi, dan komponen.
4. **Tanpa web request.** Jangan memanggil WebSearch, WebFetch, `curl`, `wget`, atau peramban. Sumber rujukan hanya repositori ini, dokumen ini, README serta berkas tipe di `node_modules`, dan `search_docs` pada MCP Supabase. Akses jaringan yang diizinkan terbatas pada `npm install`, `npx expo install`, EAS Build, dan MCP Supabase.
5. **TDD dengan unit test.** Tulis unit test yang gagal, tulis kode sampai lulus, lalu rapikan. Jenis pengujian lain tidak dikerjakan (lihat bagian 11).

6. **Skill `/bahasa-inti`.** Muat skill ini sebelum menulis teks berbahasa Indonesia apa pun: komentar kode, teks antarmuka di `copy.ts`, isi soal dan opsi, serta laporan akhir tugas.
7. **Skill `/humanizer-id`.** Jalankan skill ini pada teks berbahasa Indonesia yang dibaca pemain, yaitu `copy.ts` dan data awal soal, sebelum teks itu disimpan. Tujuannya agar kalimat terdengar alami dan tidak kaku.
8. **Skill `/stop-slop`.** Jalankan skill ini pada semua prosa yang ditulis Claude dalam bahasa apa pun: `README.md`, `ASSETS.md`, pesan commit, deskripsi pull request, komentar kode, dan laporan akhir tugas.

Urutan pemakaian untuk teks berbahasa Indonesia: `/bahasa-inti` saat menulis, `/humanizer-id` saat menyunting, lalu `/stop-slop` sebagai pemeriksaan akhir. Teks berbahasa Inggris hanya melewati `/stop-slop`.

Batas pemakaian ketiga skill bahasa:

- Skill hanya mengubah prosa. Identifier, nama berkas, kode galat, dan nilai enum tidak disentuh.
- Skill tidak boleh melanggar aturan lain di dokumen ini. Komentar tetap satu baris paling banyak 30 kata (bagian 9.4), dan teks antarmuka tetap mengikuti pembagian bahasa bagian 5.
- Istilah Inggris yang ditetapkan pada bagian 5, seperti Room dan Ready, tidak diterjemahkan walaupun skill menyarankannya.
- Makna, angka, dan kunci jawaban soal tidak boleh berubah saat teks disunting.

Bila MCP atau salah satu skill tidak tersedia, hentikan pekerjaan dan laporkan. Jangan menggantinya dengan tebakan.

Aturan 4 juga berlaku untuk aset. Claude tidak pernah mengunduh gambar, fon, atau suara. Alur pengadaan aset diatur pada bagian 18.
9. **Referensi UI** Setiap membuat UI selalu berpatokan pada D:\Users\Erik\git\kuvka\Kuvka Mobile UI UX v2.html

## 2.1 Papan Tugas: `TASK.md`

`TASK.md` di akar repositori adalah daftar kerja tunggal proyek. Setiap butirnya memiliki ID (contoh `ROOM-07`), rujukan ke `PRD.md` dan `CLAUDE.md`, kriteria selesai, dan ketergantungan. Aturan berikut mengikat pada setiap tugas tanpa pengecualian:

1. **Baca sebelum mulai.** Sebelum mengerjakan tugas apa pun, buka `TASK.md`, cari butir terkait, dan periksa kolom "Bergantung". Bila ada butir yang belum selesai, kerjakan itu lebih dahulu atau laporkan ke pemilik produk.
2. **Tandai saat mulai.** Ubah `- [ ]` menjadi `- [~]` pada butir yang sedang dikerjakan. Satu agen hanya memegang butir yang sedang ia kerjakan.
3. **Perbarui saat selesai.** Setelah Definisi Selesai (bagian 16) terpenuhi, ubah `- [~]` menjadi `- [x]` pada commit yang sama dengan kodenya. Mencentang `- [x]` sebelum unit test dan lint lulus dilarang.
4. **Tandai bila terblokir.** Ubah menjadi `- [!]` dan tulis satu baris alasan di bawah butir, misalnya menunggu DEP atau OQ dari pemilik produk. Jangan mengerjakan butir lain yang bergantung padanya.
5. **Catat temuan baru.** Pekerjaan yang ditemukan di tengah tugas dan belum ada di daftar ditambahkan sebagai butir baru di tahap yang sesuai, dengan ID berikutnya dari prefix itu, lalu dilaporkan di akhir tugas. Pekerjaan tidak dikerjakan diam-diam di luar daftar.
6. **Satu tugas, satu butir.** Pesan commit menyebut ID butir, contoh `feat(rooms): add atomic join service (ROOM-07)`. Tugas yang menyentuh banyak butir dipecah.
7. **Perbarui ringkasan.** Tabel ringkasan di kepala `TASK.md` (jumlah butir per tahap dan per status) diperbarui setiap kali status butir berubah.
8. **Jangan menghapus butir.** Butir yang batal ditandai `- [-]` dengan satu baris alasan, supaya riwayat keputusan tetap terbaca.
9. **Laporan akhir.** Laporan akhir setiap tugas menyebut ID butir yang selesai, yang diblokir, dan yang baru ditambahkan.

Tugas yang selesai tanpa memperbarui `TASK.md` dianggap belum selesai.

Arti penanda status:

| Penanda | Arti |
|---|---|
| `- [ ]` | Belum dikerjakan |
| `- [~]` | Sedang dikerjakan |
| `- [x]` | Selesai dan memenuhi Definisi Selesai |
| `- [!]` | Terblokir, alasan dicatat di bawah butir |
| `- [-]` | Dibatalkan, alasan dicatat di bawah butir |

## 3. Ringkasan Produk

| Butir | Isi |
|---|---|
| Nama | Kuvka |
| Jenis | Gim kuis multipemain daring berupa aplikasi ponsel |
| Pemain | 2 sampai 4 orang per room |
| Bahasa antarmuka | Indonesia santai dengan istilah gim berbahasa Inggris |
| Platform utama | Android dan iOS lewat React Native. Android menjadi sasaran pertama |
| Karakter visual | Lembut, hangat, ramah perempuan, dominan soft pink |
| Biaya operasi | Rp0 (lihat bagian 12) |
| Stack tetap | React Native (Expo) untuk aplikasi, Supabase untuk backend, Cloudflare R2 untuk gambar konten (bagian 6) |
| Transport realtime | WebSocket (WSS) lewat Supabase Realtime (bagian 7.7) |
| Pengambilan daftar | Selalu per halaman dari backend, tidak memuat semua data di awal (bagian 9.9) |

Kuvka mempertemukan pasangan dan teman dalam kuis singkat. Satu pertandingan berlangsung 3 sampai 5 menit.

## 4. Aturan Gim

### 4.1 Room

- Pemain membuat room dan memperoleh kode 6 karakter (huruf kapital dan angka, tanpa `0`, `O`, `1`, `I`).
- Pemain lain bergabung melalui kode atau tautan undangan `kuvka://r/{code}`. Pemain yang belum masuk menyelesaikan login lebih dahulu, lalu aplikasi membuka room tersebut.
- Kapasitas maksimum 4 pemain. Pemain kelima menerima pesan "Room-nya udah penuh".
- Room bersifat privat. Kuvka tidak menyediakan daftar room publik, pencarian lawan acak, atau obrolan teks.
- Pembuat room menjadi host. Host mengatur Room Settings (bagian 4.10), menambah bot (bagian 4.11), mengeluarkan pemain dari lobi, lalu memulai pertandingan.
- Bila host keluar, pemain yang bergabung paling awal menjadi host baru.
- Pertandingan hanya dapat dimulai bila jumlah soal aktif pada kategori terpilih mencukupi jumlah ronde.
- Tombol "Main Lagi" mengembalikan room yang sama ke status `LOBBY` dengan skor nol.
- Room yang tidak selesai dan berumur lebih dari 2 jam dihapus saat ada pembuatan room baru.

### 4.2 Pasangan

- Room berisi 2 pemain membentuk satu pasangan.
- Room berisi 4 pemain membentuk dua pasangan, yaitu Team A dan Team B. Pemain memilih tim di lobi.
- Room berisi 3 pemain hanya dapat memainkan Speed Battle dan Survival secara perorangan.
- Bot mengisi slot kosong pada mode yang mengizinkannya dan dihitung sebagai peserta saat pembentukan tim.

### 4.3 Mode Speed Battle

Kategori: General Knowledge dan Guess the Country (bendera, ibu kota, benua).

1. Server mengirim satu soal pilihan ganda dengan 4 opsi kepada semua pemain secara serentak. Urutan opsi diacak oleh server dan sama untuk semua pemain.
2. Setiap pemain menjawab satu kali dalam 10 detik. Jawaban tidak dapat diubah.
3. Ronde berakhir saat semua pemain terhubung sudah menjawab atau waktu habis.
4. Skor jawaban benar: `100 + floor(100 × sisa_ms / durasi_ms)`. Jawaban salah atau kosong bernilai 0.
5. Layar hasil ronde tampil 3 detik, lalu ronde berikutnya dimulai.
6. Pada room 2 pemain, kedua pasangan saling beradu. Pada room 4 pemain, skor tim adalah jumlah skor kedua anggotanya.
7. Skor akhir yang sama menghasilkan "Seri nih!".

### 4.4 Mode Know Your Partner

Kategori: Relationship dan Partner's Family. Mode ini memerlukan 2 atau 4 pemain.

1. Setiap ronde memiliki satu subjek dalam tiap pasangan. Peran subjek bergantian setiap ronde.
2. Subjek menjawab soal tentang dirinya. Pasangannya menebak jawaban subjek atas soal yang sama. Keduanya menjawab serentak dalam 15 detik.
3. Jawaban yang sama memberi 100 poin kepada kedua anggota pasangan. Mode ini tidak memakai bonus kecepatan.
4. Soal tidak memiliki kunci jawaban. Kecocokan ditentukan dari pilihan subjek.
5. Soal memakai kata "pasangan" dan "kamu", tanpa asumsi gender, status pernikahan, atau peran dalam rumah tangga.
6. Soal tidak memuat konten seksual, tubuh, penampilan fisik, atau kalimat yang menyalahkan salah satu pihak. Topik serius seperti uang bersama, karier, dan keluarga hanya muncul pada soal Study Case (bagian 4.16).

### 4.5 Mode This or That

Kategori: Daily Vibes dan Date & Travel. Mode ini memerlukan 2 atau 4 pemain manusia.

1. Setiap soal menawarkan dua pilihan selera, contoh "Pantai atau gunung?".
2. Kedua anggota pasangan memilih seleranya sendiri secara serentak.
3. Pilihan yang sama memberi 100 poin kepada kedua anggota. Mode ini tidak memakai bonus kecepatan dan tidak memiliki kunci jawaban.
4. Layar hasil akhir menampilkan persentase kekompakan: `jumlah_match / jumlah_ronde × 100`.

### 4.6 Mode Survival

Kategori: General Knowledge, Guess the Country, atau Mixed. Mode ini menerima 2 sampai 4 peserta dan selalu perorangan.

1. Setiap peserta memulai dengan sejumlah nyawa sesuai pengaturan Lives.
2. Jawaban salah atau kosong mengurangi satu nyawa. Jawaban benar menambah skor dengan rumus Speed Battle.
3. Peserta tanpa nyawa tersisih dan menonton sampai pertandingan selesai.
4. Pertandingan berakhir saat tersisa satu peserta atau jumlah ronde habis.
5. Pemenang ditentukan dari sisa nyawa terbanyak, lalu skor tertinggi. Bila semua peserta tersisih pada ronde yang sama, skor tertinggi menang.

### 4.7 Mode Tag Team

Kategori: General Knowledge, Guess the Country, atau Mixed. Mode ini memerlukan tepat 4 peserta dalam dua tim.

1. Setiap ronde hanya satu anggota dari tiap tim yang menjawab. Giliran bergantian setiap ronde.
2. Anggota yang menunggu melihat soal dengan opsi nonaktif dan label "Giliran pasangan".
3. Skor jawaban benar memakai rumus Speed Battle dan masuk ke skor tim.
4. Tim dengan skor tertinggi menang.

### 4.8 Mesin Status Room

```
LOBBY → COUNTDOWN (3 dtk) → QUESTION → REVEAL (3 dtk) → QUESTION … → FINISHED → LOBBY
```

Perpindahan status hanya terjadi di server melalui operasi compare-and-set (lihat bagian 8). Setiap mode menentukan syarat selesai melalui `isFinished`, sehingga Survival dapat berakhir sebelum ronde terakhir.

### 4.9 Koneksi Terputus

- Pemain yang terputus ditandai `away` dan pertandingan tetap berjalan.
- Pemain yang kembali mengambil snapshot room lewat `get_room_state` dan melanjutkan dari ronde aktif.
- Pertandingan berakhir bila pemain manusia yang terhubung kurang dari 2 orang selama 30 detik. Pada room dengan satu manusia dan bot, batasnya 1 orang.

### 4.10 Room Settings

Host mengubah pengaturan hanya saat status `LOBBY`. Pemain lain melihat pengaturan dalam mode baca. Setiap perubahan disiarkan melalui `room.state`.

| Setting | Pilihan | Bawaan | Berlaku pada |
|---|---|---|---|
| Game Mode | Speed Battle, Know Your Partner, Heart to Heart, This or That, Survival, Tag Team, Doodle Date, Arcade Rush | Speed Battle | Semua mode |
| Category | Sesuai mode, ditambah Mixed bila mode memiliki lebih dari satu kategori | Kategori pertama | Semua mode |
| Rounds | 5, 10, 15 (Survival: 10, 15, 20. Doodle Date: 3, 5, 8. Arcade Rush: 1, 3, 5) | 10 (Doodle Date: 5. Arcade Rush: 3) | Semua mode |
| Round Time | 30, 45, 60 detik | 45 | Doodle Date, Arcade Rush. Menggantikan Answer Time dan memakai kolom `answer_seconds` yang sama |
| Answer Time | 5, 10, 15, 20 detik. Study Case: 20, 30, 45 detik | 10 (Know Your Partner dan Heart to Heart: 15). Study Case: 30 | Semua mode kuis. Heart to Heart memakainya per langkah |
| Question Style | Quick, Study Case, Mixed | Mixed | Semua mode kuis dan Doodle Date |
| Difficulty | Easy, Medium, Hard, Mixed | Mixed | Speed Battle, Survival, Tag Team |
| Lives | 1, 3, 5 | 3 | Survival |
| Bots | 0 sampai 3 bot | 0 | Speed Battle, Survival, Tag Team, Arcade Rush |
| Bot Level | Easy, Normal, Hard | Normal | Mode yang mengizinkan bot |
| Lock Room | On, Off | Off | Semua mode |

Ringkasan syarat mode:

| Mode | Peserta | Bot | Format | Kunci jawaban |
|---|---|---|---|---|
| Speed Battle | 2 sampai 4 | Boleh | Perorangan, atau tim bila 4 peserta | Ada |
| Know Your Partner | 2 atau 4 manusia | Tidak | Pasangan | Tidak ada |
| Heart to Heart | 2 atau 4 manusia | Tidak | Pasangan | Tidak ada |
| This or That | 2 atau 4 manusia | Tidak | Pasangan | Tidak ada |
| Survival | 2 sampai 4 | Boleh | Perorangan | Ada |
| Tag Team | Tepat 4 | Boleh | Dua tim | Ada |
| Doodle Date | 2 atau 4 manusia | Tidak | Pasangan, tanpa skor | Tidak ada |
| Arcade Rush | 2 sampai 4 | Boleh | Perorangan, atau tim bila 4 peserta | Tidak ada |

Aturan penerapan:

- Seluruh syarat pada kedua tabel disimpan sebagai satu struktur `MODE_RULES` di `@game/modeRules.ts`. Validasi server, tampilan lobi, dan strategi mode membaca struktur yang sama.
- Satu fungsi `validateSettings` memeriksa semua kombinasi, baik di aplikasi maupun di Edge Function. Kombinasi tidak sah ditolak dengan kode galat.
- Pengaturan yang tidak berlaku pada mode terpilih disembunyikan di lobi dan dikembalikan ke nilai bawaan.
- Saat host berpindah ke mode tanpa bot, semua bot dikeluarkan dan lobi menampilkan "Bot nggak bisa ikut di mode ini". Tombol "Tambah Bot" disembunyikan pada mode tanpa bot.
- Host dapat memilih lebih dari satu mode di Room Settings sebagai **Multi-Mode Playlist** (`rooms.mode_queue`). Mode pertama dimainkan lebih dulu; saat selesai (`FINISHED`), layar hasil akhir menampilkan tombol **"Lanjut: {Mode Berikutnya}"** yang memajukan room ke mode berikutnya dengan pengaturan bawaan mode tersebut (dan otomatis mengeluarkan bot bila mode berikutnya tidak mengizinkan bot).
- Lock Room menolak pemain baru dengan pesan "Room-nya lagi dikunci". Pemain yang sudah berada di room tetap dapat menyambung ulang.
- Tombol "Mulai Game" aktif bila jumlah peserta memenuhi syarat mode, semua manusia berstatus Ready, dan jumlah soal mencukupi.

### 4.11 Bot

Bot bersifat opsional dan hanya ditambahkan oleh host.

- Host menekan "Tambah Bot" pada slot kosong. Jumlah bot maksimum 3, dan room selalu memiliki minimal satu manusia.
- Bot selalu berstatus Ready, memakai nama dari daftar tetap (Mochi, Peach, Bobo), dan selalu menampilkan label "BOT".
- Pemain manusia yang bergabung saat room penuh oleh bot menggantikan bot yang ditambahkan paling akhir.
- Bot tidak tercatat pada riwayat dan statistik pemain.

| Bot Level | Peluang benar | Waktu jawab (bagian dari Answer Time) |
|---|---|---|
| Easy | 50% | 50% sampai 80% |
| Normal | 70% | 30% sampai 60% |
| Hard | 90% | 15% sampai 40% |

Penerapan:

- Jawaban bot dihasilkan fungsi murni `simulateBotAnswer(question, level, rng)` yang mengembalikan `choiceId` dan `elapsedMs`.
- `rng` adalah generator `mulberry32` dengan seed dari hash string `"{room_id}:{round_no}:{player_id}"`, sehingga hasilnya dapat diulang pada unit test dan dihitung ulang saat ronde ditutup.
- Jawaban bot ditulis saat ronde ditutup, di dalam transaksi yang sama dengan penilaian. Tidak ada tugas latar atau pengatur waktu khusus bot.
- `round.started` membawa `bot_lock_ms` per bot agar klien menampilkan "Locked in!" pada waktunya. Nilai ini tidak memuat pilihan bot.
- Ronde ditutup lebih awal saat semua manusia terhubung sudah menjawab. Bot tetap dinilai dengan `elapsed_ms` hasil simulasi.

### 4.12 Bank Soal: Nuansa dan Contoh

Nuansa umum:

- Bahasa Indonesia santai dan hangat, seperti teman yang mengajak bermain. Istilah populer berbahasa Inggris boleh dipakai seperlunya.
- Soal Quick paling panjang 90 karakter dan opsinya paling panjang 24 karakter agar terbaca dalam 2 detik. Soal Study Case mengikuti batas pada bagian 4.16.
- Soal berkunci jawaban memakai fakta yang stabil dan dapat diverifikasi. Hindari fakta yang berubah menurut waktu, seperti nama pejabat atau rekor terbaru.
- Soal jebakan, permainan kata yang menyesatkan, dan dua opsi yang sama-sama benar dilarang.
- Konteks Indonesia diutamakan pada General Knowledge. Topik politik, SARA, dan tragedi dihindari.
- Soal tanpa kunci jawaban bersifat ringan dan positif. Setiap opsi harus sama layaknya untuk dipilih, tanpa opsi yang membuat pemain tampak buruk.
- Pada soal bendera, opsi tidak boleh memuat pasangan bendera yang nyaris sama, seperti Indonesia dan Monako.

Tingkat kesulitan untuk soal berkunci jawaban:

| Difficulty | Patokan |
|---|---|
| Easy | Pengetahuan sehari-hari yang dikenal hampir semua orang |
| Medium | Pelajaran sekolah menengah atau pengetahuan populer |
| Hard | Butuh wawasan khusus, tetap dapat ditebak dengan nalar |

Contoh soal (opsi pertama adalah kunci jawaban bila mode memilikinya):

| Kategori | Soal | Opsi |
|---|---|---|
| General Knowledge (Easy) | Planet terdekat dari Matahari? | Merkurius, Venus, Mars, Bumi |
| General Knowledge (Medium) | Candi Borobudur ada di provinsi mana? | Jawa Tengah, DI Yogyakarta, Jawa Timur, Bali |
| General Knowledge (Hard) | Unsur kimia dengan simbol Au? | Emas, Perak, Aluminium, Tembaga |
| Guess the Country (Easy) | Ibu kota Jepang? | Tokyo, Kyoto, Osaka, Seoul |
| Guess the Country (Medium) | Negara mana yang ada di benua Afrika? | Kenya, Peru, Nepal, Fiji |
| Guess the Country (gambar) | Ini bendera negara mana? | Kanada, Austria, Swiss, Denmark |
| Relationship | Kalau lagi bad mood, kamu paling butuh apa? | Dipeluk, Ditemenin ngobrol, Dikasih me time, Dibeliin makanan |
| Relationship | Date ideal versi kamu? | Nonton film, Kulineran, Staycation, Jalan-jalan ke alam |
| Relationship | Kalau lagi kangen, kamu biasanya ngapain? | Chat duluan, Langsung telepon, Kirim meme, Nunggu dihubungi |
| Relationship | Hal kecil yang paling bikin kamu seneng? | Dikabarin tanpa diminta, Dibawain makanan, Dipuji, Diajak jalan dadakan |
| Relationship | Kalau lagi berantem, kamu maunya gimana? | Langsung dibahas, Butuh waktu sendiri dulu, Dipeluk dulu, Ditulis lewat chat |
| Partner's Family | Kalau kumpul keluarga, kamu biasanya ngapain? | Bantu di dapur, Ngobrol sama yang tua, Main sama bocil, Cari pojokan tenang |
| Partner's Family | Siapa yang paling sering kamu hubungi di keluarga? | Ibu, Ayah, Kakak atau adik, Anggota keluarga lain |
| Daily Vibes | Night owl atau morning person? | Night owl, Morning person |
| Daily Vibes | Masak bareng atau order online? | Masak bareng, Order online |
| Date & Travel | Pantai atau gunung? | Pantai, Gunung |
| Date & Travel | Trip penuh itinerary atau spontan aja? | Full itinerary, Spontan aja |

Pada Know Your Partner, soal ditampilkan dalam dua sudut pandang. Subjek melihat "Kalau lagi bad mood, kamu paling butuh apa?", sedangkan penebak melihat "Kalau lagi bad mood, {nama} paling butuh apa?". Templat soal memakai penanda `{subject}` yang diisi server.

Berkas `supabase/seed/questions.sql` mengisi minimal 60 soal per kategori, dan paling sedikit separuhnya bergaya Study Case. Untuk kategori berkunci jawaban, jumlah itu dibagi rata pada tiga tingkat kesulitan. Berkas ini hanya mengisi kategori yang belum memiliki soal, sehingga suntingan pemilik proyek di Supabase tidak tertimpa.

Setelah data awal terisi, Supabase menjadi tempat tunggal untuk menyunting soal (bagian 7.10).

### 4.13 Mode Heart to Heart

Kategori: Relationship. Mode ini memerlukan 2 atau 4 pemain manusia dan tidak menerima bot.

Pada Know Your Partner, hanya satu orang yang menjadi subjek tiap ronde. Pada Heart to Heart, kedua anggota pasangan menjawab dan menebak pada soal yang sama.

Alur satu ronde:

1. Server mengirim satu soal tentang hubungan pacaran kepada semua pemain.
2. **Langkah 1, "Jawaban Kamu".** Pemain memilih jawaban tentang dirinya sendiri. Soal tampil dengan sudut pandang "kamu".
3. **Langkah 2, "Tebak Jawaban Pasangan".** Pemain menebak jawaban yang dipilih pasangannya. Soal tampil dengan nama pasangan.
4. Langkah 2 baru terbuka setelah langkah 1 terkunci. Kedua pilihan tidak dapat diubah.
5. Satu pengatur waktu mencakup kedua langkah dengan durasi dua kali Answer Time.
6. Ronde berakhir saat semua pemain terhubung menyelesaikan kedua langkah atau waktu habis.

Penilaian:

- Tebakan yang sama dengan jawaban pasangan memberi 100 poin kepada penebak.
- Bila kedua anggota saling menebak dengan benar, masing-masing memperoleh bonus 50 poin dengan label "Perfect Sync!".
- Langkah yang kosong tidak menghasilkan poin. Tebakan atas jawaban yang kosong dihitung salah.
- Mode ini tidak memakai bonus kecepatan dan tidak memiliki kunci jawaban.
- Pada room 4 pemain, skor tim adalah jumlah skor kedua anggotanya.

Layar hasil ronde menampilkan dua baris untuk tiap pemain: "Pilihan kamu" berdampingan dengan "Tebakan {nama}", lalu status match pada kedua arah. Layar ini tampil 5 detik karena isinya lebih banyak.

Privasi pada room 4 pemain: rincian jawaban dan tebakan hanya dikirim kepada pasangan yang bersangkutan. Pasangan lain hanya menerima status match dan skor.

Layar hasil akhir menampilkan persentase kekompakan: `jumlah_tebakan_benar / jumlah_tebakan × 100`.

Soal memakai kategori Relationship yang sama dengan Know Your Partner, sehingga penanda `{subject}` berlaku: langkah 1 mengisinya dengan "kamu", langkah 2 dengan nama pasangan. Soal harus dapat dijawab setiap orang tentang dirinya sendiri. Soal berbentuk perbandingan seperti "Siapa yang lebih sering minta maaf duluan?" tidak dipakai karena jawabannya bergantung pada sudut pandang.

### 4.14 Mode Doodle Date

Kategori: Animals, Plants, Objects, atau Mixed. Mode ini memerlukan 2 atau 4 pemain manusia dan tidak menerima bot.

Alur satu ronde:

1. Server mengirim satu kata tema kepada semua pemain, contoh "Kucing".
2. Setiap pemain menggambar tema itu di kanvasnya sendiri selama Round Time. Pemain tidak melihat gambar pemain lain selama menggambar.
3. Klien mengirim gambar secara otomatis 1 detik sebelum tenggat. Pemain juga dapat menekan "Done" lebih awal.
4. Layar hasil ronde menampilkan gambar kedua anggota pasangan berdampingan selama 8 detik.
5. Setiap pemain memberi satu reaksi pada gambar pasangannya: "Cute!", "LOL", atau "Masterpiece".

Mode ini bersifat santai: tanpa skor, tanpa pemenang, dan tanpa bonus kecepatan. Layar hasil akhir berjudul "Our Gallery" dan menampilkan semua gambar pertandingan tersebut.

Contoh tema:

| Kategori | Tema |
|---|---|
| Animals | Kucing, Gajah, Ikan paus, Kupu-kupu, Bebek |
| Plants | Bunga matahari, Kaktus, Pohon kelapa, Jamur, Semangka |
| Objects | Payung, Sepeda, Cangkir kopi, Kacamata, Balon |

Tema Quick berupa benda konkret yang dikenal semua orang, paling panjang 24 karakter, dan dapat digambar dalam 30 detik. Tema Study Case berupa adegan sehari-hari sesuai bagian 4.16. Tema disimpan di tabel `questions` pada kategori ber-`mode_group` `DRAW` tanpa opsi, sehingga dapat disunting di Supabase seperti soal lain.

Alat gambar:

- Enam warna gambar: `plum-900`, `pink-500`, jingga `#F59E0B`, hijau `#34B27B`, biru `#5B8DEF`, dan cokelat `#92400E`. Keenamnya hanya untuk goresan, tidak untuk antarmuka.
- Dua ukuran kuas: tipis dan tebal.
- Tombol "Undo" menghapus goresan terakhir. Tombol "Clear" mengosongkan kanvas setelah konfirmasi.
- Kanvas berbentuk persegi dengan latar `cream`.

Penyimpanan gambar:

- Gambar disimpan sebagai data goresan (daftar titik, warna, dan ukuran kuas) pada tabel `drawings`, tanpa berkas gambar. Cara ini tidak memerlukan kunci `service_role` dan ukurannya kecil.
- Koordinat dinormalkan ke bilangan bulat 0 sampai 1000, sehingga gambar tampil sama pada semua ukuran layar.
- Batas satu gambar: 300 goresan, 4000 titik, dan 24 KB JSON. Klien membuang titik yang berjarak kurang dari 4 satuan dari titik sebelumnya.
- Server memvalidasi struktur, rentang koordinat, warna, ukuran kuas, dan seluruh batas sebelum menyimpan.
- Gambar dari pertandingan yang selesai tersimpan permanen. Setiap pemain menyimpan paling banyak 100 gambar. Gambar terlama dihapus saat batas terlampaui.

Layar Gallery:

- Menampilkan gambar pemain berdampingan dengan gambar pasangannya pada ronde yang sama, beserta tema, tanggal, dan reaksi.
- Hanya peserta room terkait yang dapat melihat sebuah gambar.
- Layar memuat 12 pasang gambar per halaman dengan satu RPC `list_gallery` berkursor. Halaman berikutnya diminta ke backend saat pemain menggulir mendekati ujung daftar (bagian 9.9). Seluruh Gallery tidak dimuat di awal.
- Daftar memakai `FlatList`, sehingga kanvas kecil hanya digambar saat terlihat.
- Tombol "Simpan Gambar" menyimpan gambar sebagai PNG ke galeri ponsel (bagian 19.7).
- Pemain dapat menghapus gambarnya sendiri. Penghapusan bersifat permanen.

### 4.15 Mode Arcade Rush

Mode ini menerima 2 sampai 4 peserta dan mengizinkan bot. Gim yang tersedia saat ini satu, yaitu **Heart Catch**. Jangan menambah gim arcade lain sebelum diminta.

Aturan Heart Catch:

1. Pemain menggeser keranjang ke kiri dan kanan untuk menangkap benda yang jatuh. Kendali memakai satu ibu jari.
2. Satu ronde berlangsung selama Round Time. Kecepatan jatuh bertambah seiring waktu.
3. Nilai benda:

| Benda | Nilai | Efek lain |
|---|---|---|
| Hati merah muda | +10 | Menambah combo |
| Hati emas (jarang) | +50 | Menambah combo |
| Hati retak | −20 | Combo kembali ke nol |
| Hati yang terlewat | 0 | Combo kembali ke nol |

4. Setiap 5 tangkapan beruntun menaikkan pengali skor satu tingkat, paling tinggi 3×.
5. Skor ronde tidak pernah lebih rendah dari nol.
6. Skor pertandingan adalah jumlah skor semua ronde. Pada room 4 peserta, skor tim adalah jumlah skor kedua anggotanya.

Rancangan multipemain:

- Simulasi berjalan di klien masing-masing. Server tidak menghitung fisika.
- `round.started` membawa `seed`. Semua klien memakai generator angka acak `mulberry32` dengan seed itu, sehingga urutan dan posisi benda sama untuk semua peserta.
- Klien menyiarkan event `arcade.scores` berisi skor terkininya setiap 2 detik agar papan skor lawan bergerak selama permainan. Kiriman ini tidak ditulis ke basis data.
- Klien menyimpan skornya lewat RPC `submit_arcade_score` setiap 10 detik dan satu kali saat ronde berakhir. Server menyimpan nilai terakhir dengan satu perintah upsert.
- Server menerima `submit_arcade_score` sampai 2 detik setelah tenggat. Nilai terakhir yang tersimpan menjadi skor ronde.
- Server menolak skor yang melampaui `ARCADE_MAX_SCORE_PER_SECOND × detik_berjalan`.
- Skor bot dihitung fungsi murni `simulateBotScore(level, seconds, rng)` saat ronde ditutup: Easy 40% sampai 55%, Normal 55% sampai 75%, dan Hard 75% sampai 90% dari `ARCADE_REFERENCE_SCORE_PER_SECOND × seconds`.

Konsekuensi rancangan ini: skor berasal dari klien, sehingga pemain yang mengubah kode dapat berbuat curang sampai batas atas. Risiko itu diterima karena room bersifat privat dan gim berstatus eksperimen.

Tampilan: semua benda digambar dengan bentuk kanvas (path hati, lingkaran, persegi membulat) berwarna palet. Mode ini tidak memakai berkas gambar. Aturan teknis kanvas berada pada bagian 19.7.

### 4.16 Soal Study Case

Study Case adalah soal berbentuk cerita situasi dari kehidupan sehari-hari, lebih panjang dan lebih serius daripada soal Quick. Bank soal memuat lebih banyak Study Case daripada Quick.

Struktur dan batas panjang:

| Bagian | Quick | Study Case |
|---|---|---|
| Cerita situasi (`context`) | Tidak ada | 80 sampai 240 karakter, 2 atau 3 kalimat |
| Pertanyaan (`text`) | Paling panjang 90 karakter | Paling panjang 140 karakter |
| Opsi | Paling panjang 24 karakter | 30 sampai 90 karakter, berupa tindakan atau alasan |
| Tema Doodle Date | Benda, paling panjang 24 karakter | Adegan, paling panjang 90 karakter |
| Answer Time bawaan | 10 detik | 30 detik |
| Round Time Doodle Date | 30, 45, 60 detik | 60, 90 detik |
| Waktu baca | Tidak ada | 6 detik |

Aturan bermain:

- Host memilih Question Style di Room Settings: Quick, Study Case, atau Mixed. Pada Mixed, tiap ronde mengambil gaya soal secara acak dengan peluang Study Case 60%.
- Soal Study Case diawali waktu baca 6 detik. Selama itu opsi tampil redup, belum dapat dipilih, dan pengatur waktu belum berjalan.
- `round.started` membawa `answers_open_ms`. Bonus kecepatan dihitung sejak waktu itu, sehingga pembaca cepat dan pembaca teliti mendapat kesempatan yang sama.
- Answer Time ronde mengikuti gaya soalnya. Pada Mixed, pengaturan Answer Time host berlaku untuk Quick, dan Study Case memakai nilai bawaannya.
- Pada Heart to Heart, waktu baca hanya berlaku pada langkah 1.
- Bot menunggu sampai waktu baca selesai sebelum "menjawab".
- Arcade Rush tidak memakai soal, sehingga Question Style tidak berlaku di sana.

Tema Study Case untuk mode berkunci jawaban (Speed Battle, Survival, Tag Team):

| Tema | Isi | Contoh situasi |
|---|---|---|
| Daily Life | Keamanan digital, belanja, transportasi, etika bertetangga | Tautan mencurigakan, diskon bertingkat, struk yang salah hitung |
| Money Smart | Anggaran, tabungan, cicilan, hitungan persen | Aturan 50/30/20, bunga pinjaman, patungan yang adil |
| Work & Study | Manajemen waktu, komunikasi kerja, logika | Tenggat bentrok, membagi tugas kelompok, membaca jadwal |
| Health Basics | Pengetahuan umum yang mapan | Jam tidur, label gizi, kebersihan makanan |

Aturan isi untuk mode berkunci jawaban:

- Kunci jawaban harus dapat dibuktikan dengan hitungan, logika, atau pengetahuan umum yang mapan. Soal yang jawabannya bergantung pada pendapat tidak dipakai di mode ini.
- Soal Health Basics tidak memberi diagnosis, dosis obat, atau saran pengobatan.
- Soal hitungan memakai angka bulat yang dapat dihitung di kepala dalam 20 detik.
- Tiga opsi salah harus masuk akal dan mewakili kekeliruan yang umum, contohnya menjumlahkan dua diskon secara langsung.
- Opsi ditulis sejajar: panjangnya mirip dan bentuk kalimatnya sama, sehingga kunci jawaban tidak tertebak dari panjangnya.

Tema Study Case untuk mode pasangan (Know Your Partner, Heart to Heart, This or That):

| Tema | Contoh situasi |
|---|---|
| Komunikasi | Cara bercerita saat hari berat, cara berdamai setelah berselisih |
| Uang bersama | Menabung untuk tujuan bersama, bantuan mendadak untuk keluarga, cara membagi pengeluaran |
| Karier dan jarak | Tawaran kerja di kota lain, jam kerja yang bentrok, lanjut studi |
| Keluarga | Membagi waktu hari raya, batasan dengan keluarga besar, merawat orang tua |
| Rencana ke depan | Tempat tinggal, prioritas lima tahun, cara mengambil keputusan besar |

Aturan isi untuk mode pasangan:

- Tidak ada kunci jawaban. Setiap opsi adalah pilihan yang wajar dan sama terhormatnya. Opsi yang membuat pemilihnya tampak egois, boros, atau tidak peduli tidak dipakai.
- Cerita situasi bersifat netral: tidak menyebut siapa yang salah, tidak mengasumsikan gender, status pernikahan, agama, atau besar penghasilan.
- Soal menanyakan kebutuhan atau cara, tidak menanyakan angka pribadi. Contoh yang dipakai: "kamu maunya gimana?". Contoh yang tidak dipakai: "berapa gaji kamu?".
- Topik yang tidak dipakai walaupun serius: perselingkuhan, kekerasan, riwayat hubungan sebelumnya, kondisi kesehatan pribadi, dan hal seksual.
- Lobi menampilkan keterangan "Soalnya agak serius" saat host memilih Study Case pada mode pasangan, sehingga semua pemain tahu sebelum mulai.
- Layar hasil ronde memuat kalimat penutup yang menenangkan saat jawaban berbeda, dan tombol "Tahan dulu" untuk menunda ronde berikutnya paling lama 30 detik agar pasangan sempat mengobrol.

Contoh soal Study Case (opsi pertama adalah kunci jawaban bila mode memilikinya):

| Tema | Cerita situasi | Pertanyaan | Opsi |
|---|---|---|---|
| Daily Life | Kamu dapet chat dari nomor nggak dikenal yang ngaku kurir. Dia ngirim file bernama "Lihat Foto Paket.apk" dan minta kamu buka buat ngecek paketmu. | Langkah paling aman yang perlu kamu lakuin? | Jangan dibuka, blokir nomornya, lalu cek resi di aplikasi resmi. Buka file-nya sebentar, lalu langsung dihapus. Balas dan minta dia kirim ulang lewat email. Terusin ke grup keluarga buat ditanyain dulu |
| Money Smart | Gaji bersih kamu Rp6.000.000 per bulan. Kamu mau ngatur pakai aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan. | Berapa jatah tabungan kamu tiap bulan, dan berapa yang terkumpul setelah satu tahun? | Rp1.200.000 per bulan, jadi Rp14.400.000 setahun. Rp1.800.000 per bulan, jadi Rp21.600.000 setahun. Rp1.200.000 per bulan, jadi Rp12.000.000 setahun. Rp600.000 per bulan, jadi Rp7.200.000 setahun |
| Daily Life | Sebuah toko ngasih diskon 20% buat jaket seharga Rp250.000. Di kasir, kamu dapet potongan tambahan 10% dari harga setelah diskon pertama. | Berapa yang akhirnya kamu bayar? | Rp180.000, karena diskon kedua dihitung dari Rp200.000. Rp175.000, karena dua diskon itu sama dengan 30%. Rp200.000, karena potongan tambahan nggak berlaku. Rp225.000, karena cuma diskon yang lebih kecil yang dipakai |
| Work & Study | Kamu punya tiga tugas: laporan yang tenggatnya besok pagi, presentasi minggu depan, dan email yang bisa dibalas dalam 2 menit. Waktu kamu malam ini cuma 3 jam. | Urutan kerja mana yang paling masuk akal? | Balas email dulu, lalu kerjain laporan sampai selesai. Mulai dari presentasi karena paling besar. Kerjain ketiganya bergantian tiap 20 menit. Tunda semuanya dan mulai besok subuh |
| Karier dan jarak | {subject} baru aja dapet tawaran kerja impian di kota lain. Gajinya naik lumayan, tapi kalian harus LDR minimal setahun. | Apa yang paling {subject} butuhin dari pasangan di situasi itu? | Didukung penuh buat ngambil, soal jarak dipikirin bareng nanti. Diajak ngobrol panjang dulu soal untung ruginya buat berdua. Dikasih waktu mikir sendiri tanpa ditanya-tanya dulu. Ditemenin nyari pilihan lain yang nggak harus pisah kota |
| Uang bersama | Kalian lagi nabung buat tujuan bareng. Tiba-tiba salah satu keluarga butuh bantuan biaya yang lumayan gede, dan tabungan pribadi kalian nggak cukup. | Kalau itu terjadi, {subject} maunya gimana? | Pakai tabungan bareng dulu, nanti diganti pelan-pelan. Tabungan bareng jangan disentuh, bantu dari uang masing-masing. Duduk bareng dulu, sepakatin batas bantuannya, baru putusin. Bantu sebagian dulu, sisanya cari jalan lain bareng keluarga |
| Keluarga | Hari raya tinggal sebulan lagi. Dua keluarga sama-sama berharap kalian datang di hari pertama, padahal kotanya berjauhan. | Jalan keluar mana yang paling cocok buat {subject}? | Gantian tiap tahun biar adil buat dua keluarga. Hari pertama di satu keluarga, hari kedua langsung ke keluarga lain. Masing-masing pulang ke keluarganya dulu, baru ketemu setelahnya. Ajak dua keluarga kumpul di satu tempat |
| Komunikasi (This or That) | Hari ini kerjaan kamu berantakan. Ada masalah berat di kantor dan kepala kamu penuh pas sampai rumah. | Malam itu, kamu lebih milih yang mana? | Langsung cerita ke pasangan malam itu juga biar plong. Tenangin diri dulu, baru cerita besoknya kalau udah adem |
| Doodle Date | Tidak ada | Tidak ada | Tema: "Kalian berdua kehujanan pas lagi piknik di taman, dan cuma ada satu payung kecil" |

Pada soal mode pasangan, penanda `{subject}` boleh muncul di cerita situasi dan di pertanyaan. Server mengisinya dengan "kamu" atau nama pasangan sesuai sudut pandang.

## 5. Kosakata Antarmuka

Bahasa dasar aplikasi adalah bahasa Indonesia santai. Sebagian istilah memakai bahasa Inggris, dan sebagian kalimat bercampur. Semua teks antarmuka disimpan di `src/copy/copy.ts` agar konsisten.

Pembagian bahasa:

| Jenis teks | Bahasa | Contoh |
|---|---|---|
| Istilah gim yang sudah lazim | Inggris | Room, Host, Ready, Bot, Round, Score, Combo, Match, Team A |
| Nama mode, kategori, dan pengaturan | Inggris | Speed Battle, General Knowledge, Answer Time |
| Seruan singkat saat bermain | Inggris | "Get Ready!", "Go!", "Time's Up!", "It's a Match!", "Perfect Sync!" |
| Tombol aksi | Indonesia, boleh memuat satu istilah Inggris | "Buat Room", "Mulai Game", "Main Lagi", "Salin Kode" |
| Kalimat petunjuk dan status | Campuran | "Nunggu host mulai game ya", "Belum match, coba lagi di next round" |
| Pesan galat | Indonesia santai dengan istilah Inggris | "Room-nya udah penuh", "Koneksi terputus. Reconnecting…" |
| Isi soal | Indonesia santai | Mengikuti bagian 4.12 |

Aturan pencampuran:

- Satu kalimat memuat paling banyak dua istilah Inggris agar tetap mudah dibaca.
- Istilah yang sama selalu ditulis dengan cara yang sama. "Room" tidak berganti menjadi "ruangan", dan "Ready" tidak berganti menjadi "siap".
- Kata Inggris yang mendapat imbuhan Indonesia ditulis dengan tanda hubung, contoh "Room-nya" dan "di-kick".
- Sapaan memakai "kamu". Kata "Anda", "lo", dan "gue" tidak dipakai.
- Kalimat utuh berbahasa Inggris hanya dipakai untuk seruan singkat paling panjang 4 kata.
- Angka, tanggal, dan satuan mengikuti format Indonesia, contoh "12 Nov 2026" dan "1.250 pts".

| Konteks | Teks |
|---|---|
| Login | "Masuk dengan Google" |
| Beranda | "Buat Room", "Gabung Room", "Masukkan kode room" |
| Lobi | "Ajak Teman", "Salin Kode", "Ready", "Belum Ready", "Mulai Game", "Room Settings", "Tambah Bot", "Keluarkan", "Lock Room" |
| Pengaturan | "Game Mode", "Category", "Rounds", "Answer Time", "Difficulty", "Lives", "Bot Level", "Easy", "Normal", "Hard", "Mixed" |
| Survival | "Lives", "Yah, kamu out!", "Last One Standing" |
| Tag Team | "Giliran kamu!", "Giliran pasangan" |
| This or That | "or", "Kalian 80% kompak!" |
| Heart to Heart | "Jawaban Kamu", "Tebak Jawaban Pasangan", "Step 1/2", "Pilihan kamu", "Tebakan {nama}", "Perfect Sync!" |
| Doodle Date | "Gambar ini:", "Done", "Undo", "Clear", "Cute!", "LOL", "Masterpiece", "Our Gallery", "Simpan Gambar", "Gambar kamu udah kesimpen" |
| Arcade Rush | "Heart Catch", "Score", "Combo x3", "Geser buat nangkep hati", "New High Score!" |
| Galeri | "Gallery", "Belum ada gambar. Yuk main Doodle Date dulu", "Hapus", "Hapus gambar ini?" |
| Menunggu | "Nunggu pasangan kamu join…", "Nunggu host mulai game ya" |
| Hitung mundur | "Get Ready!", "3", "2", "1", "Go!" |
| Ronde | "Round 3/10", "Time's Up!", "Locked in!" |
| Study Case | "Study Case", "Question Style", "Baca dulu ya", "Jawaban kebuka dalam 4 detik", "Kunci Jawaban", "Tahan dulu", "Nggak ada jawaban yang salah" |
| Hasil Speed Battle | "Yes, bener!", "Oops, belum tepat", "+180 pts" |
| Hasil Know Your Partner | "It's a Match!", "Belum match, coba lagi di next round" |
| Hasil akhir | "Winner", "Seri nih!", "Main Lagi", "Balik ke Home" |
| Galat | "Room-nya udah penuh", "Room-nya lagi dikunci", "Room nggak ketemu, cek lagi kodenya", "Koneksi terputus. Reconnecting…" |

Nada tulisan hangat dan mendukung. Hindari ejekan atas jawaban salah, kata kasar, dan tanda seru berlebihan.

## 6. Stack

| Lapisan | Teknologi | Alasan |
|---|---|---|
| Bahasa | TypeScript mode strict | Galat tipe tertangkap sebelum aplikasi berjalan |
| Aplikasi | React Native dengan Expo (development build) | Satu basis kode untuk Android dan iOS |
| Navigasi | React Navigation (native stack) | Transisi layar bawaan platform |
| State | Zustand untuk state room dan sesi, React Context untuk tema dan pengaturan | Ringan dan tanpa boilerplate |
| Backend | Supabase: Postgres, Auth, Realtime, Edge Functions | Satu layanan tanpa server yang harus dirawat |
| Realtime | Supabase Realtime lewat WebSocket (WSS): Broadcast dan Presence pada channel privat | Semua pemain menerima kejadian ronde secara serentak, tanpa polling |
| Logika server | Fungsi Postgres (RPC) dan satu Edge Function `game-engine` | Aturan gim tidak dapat diubah dari ponsel pemain |
| Autentikasi | Supabase Auth dengan Google (ID token native) | Login satu ketukan |
| Berkas gambar | Cloudflare R2 (bucket publik) | Penyimpanan gambar tanpa biaya egress |
| Pemuat gambar | `expo-image` | Cache disk bawaan |
| Kanvas | `@shopify/react-native-skia` | Doodle Date dan Arcade Rush berjalan mulus |
| Vektor | `react-native-svg` | Maskot, shape buddies, dan ikon tanpa berkas gambar |
| Animasi | `react-native-reanimated` | Animasi berjalan di UI thread |
| Penyimpanan lokal | `@react-native-async-storage/async-storage` dan `expo-secure-store` | Pengaturan perangkat dan sesi login |
| Pendukung | `expo-font`, `expo-haptics`, `expo-linking`, `expo-device`, `expo-media-library`, `@react-native-community/netinfo`, `react-native-safe-area-context` | Fon, getar, tautan undangan, deteksi perangkat, simpan gambar, status jaringan, area aman |
| Gaya | NativeWind (Tailwind CSS) | Kelas utilitas Tailwind untuk seluruh komponen React Native |
| Mutu | ESLint, Prettier, Jest, React Native Testing Library, Husky dengan lint-staged | Lint, format, dan unit test |
| Pengolah aset | `sharp` (dependensi pengembangan) | Mengubah ukuran dan format gambar lokal |
| Build | EAS Build paket gratis atau build lokal | Tanpa biaya |

Tiga pilar berikut tetap. Tidak ada yang diganti, ditambah pesaingnya, atau dilewati tanpa persetujuan pemilik produk.

| Pilar | Peran | Yang dilarang |
|---|---|---|
| React Native dengan Expo | Seluruh antarmuka aplikasi Android dan iOS | WebView, versi web, dan kerangka UI lain |
| Supabase | Satu-satunya backend: Postgres, Auth, Realtime, Edge Functions | Server buatan sendiri, Django, Firebase, dan layanan backend lain |
| Cloudflare R2 | Satu-satunya penyimpanan gambar konten: bendera, gambar soal, ilustrasi | Penyimpanan gambar lain. Gambar pemain tidak masuk R2 (bagian 4.14) |

Komunikasi antara aplikasi dan backend dibagi dua jalur:

- **WebSocket (WSS)** untuk semua kejadian langsung: status room, ronde, skor, presence, dan skor arcade. Jalurnya satu koneksi milik klien Supabase Realtime (bagian 7.7).
- **HTTPS** untuk aksi tunggal pemain lewat RPC dan Edge Function, serta untuk mengambil snapshot dan halaman data (bagian 9.9). HTTPS tidak dipakai untuk menunggu kejadian.

Jangan menambah dependensi di luar tabel ini tanpa persetujuan. Yang sengaja tidak dipakai: Django, Redis, pustaka UI siap pakai (React Native Paper, NativeBase), Redux, Recoil, Jotai, React Query, `axios`, Detox, Appium, WebView, pustaka WebSocket atau Socket.IO terpisah, polling HTTP, dan layanan pencatat galat jarak jauh.

Konsekuensi pilihan ini:

- Tidak ada server yang selalu menyala. Pergantian ronde dipicu oleh klien, lalu diputuskan oleh server lewat operasi compare-and-set (bagian 8).
- Skia membutuhkan development build. Aplikasi tidak berjalan di Expo Go.
- Dokumentasi React Native dan Expo tidak dapat dicari di web. Rujukannya adalah README dan berkas tipe di `node_modules`.

## 7. Arsitektur

### 7.1 Struktur Direktori

```
kuvka/
├── src/
│   ├── components/        # AnswerCard/AnswerCard.tsx, .styles.ts, .test.tsx
│   ├── screens/           # Lobby/LobbyScreen.tsx, .styles.ts, .test.tsx
│   ├── navigation/        # RootNavigator.tsx, routes.ts
│   ├── services/          # supabaseClient.ts, roomService.ts, realtimeService.ts
│   ├── stores/            # useRoomStore.ts, useSessionStore.ts
│   ├── hooks/             # useRoomChannel.ts, useCountdown.ts
│   ├── theme/             # tokens.ts, ThemeProvider.tsx
│   ├── copy/              # copy.ts
│   ├── utils/
│   ├── types/             # database.ts (hasil generate), domain.ts
│   └── App.tsx
├── supabase/
│   ├── migrations/        # Berkas SQL berurutan
│   ├── functions/
│   │   ├── _shared/game/  # Aturan gim murni: modeRules.ts, scoring.ts, botSimulator.ts
│   │   ├── game-engine/   # index.ts
│   │   └── delete-account/
│   └── seed/              # questions.sql
├── assets/                # fonts, icon, splash
├── scripts/               # optimizeAssets.ts
├── app.config.ts
├── eas.json
├── tsconfig.json
├── package.json
├── ASSETS.md
└── CLAUDE.md
```

Aturan struktur:

- Setiap komponen dan layar memiliki folder sendiri yang memuat berkas utama, berkas gaya, dan berkas uji.
- `supabase/functions/_shared/game/` menjadi satu-satunya tempat aturan gim. Aplikasi mengimpornya lewat alias `@game`, dan Edge Function mengimpornya lewat path relatif. Modul di folder ini murni: tanpa impor React, React Native, Supabase, atau API Deno.
- Impor memakai alias: `@components`, `@screens`, `@navigation`, `@services`, `@stores`, `@hooks`, `@theme`, `@copy`, `@utils`, `@types`, dan `@game`. Path relatif bertingkat seperti `../../../` dilarang.
- Alias didefinisikan satu kali di `tsconfig.json` dan dibaca Babel serta Metro dari sana.
- Berkas `index.ts` yang hanya mengekspor ulang tidak dipakai.

### 7.2 Lapisan

| Lapisan | Tanggung jawab | Boleh mengimpor |
|---|---|---|
| `screens` | Menyusun komponen untuk satu layar, membaca store dan hook | `components`, `hooks`, `stores`, `theme`, `copy` |
| `components` | Tampilan murni dari props, tanpa akses data | `theme`, `copy`, komponen lain |
| `hooks` | Logika berstatus yang dipakai ulang | `stores`, `services`, `@game` |
| `stores` | State aplikasi dan aksi pengubahnya | `services`, `@game` |
| `services` | Satu-satunya lapisan yang memanggil Supabase | `types`, `utils` |
| `@game` | Aturan gim murni | Tidak ada |

Arah dependensi satu arah dari atas ke bawah. Layar dan komponen tidak memanggil Supabase secara langsung.

### 7.3 Pola Desain

| Pola | Penerapan |
|---|---|
| Service Layer | Setiap pemanggilan RPC, Edge Function, dan Realtime dibungkus fungsi di `services` |
| Custom Hook | Logika berstatus seperti hitung mundur dan langganan channel menjadi hook |
| Strategy | `GameMode` dengan metode `pickResponders`, `scoreRound`, dan `isFinished`. Implementasi: `speedBattleMode`, `survivalMode`, `tagTeamMode`, `matchMode`, `doodleMode`, dan `arcadeMode` |
| State Machine | Tipe `RoomStatus` dengan tabel transisi yang sah |
| Composition | Komponen besar disusun dari komponen kecil lewat `children` dan props |

`matchMode` melayani Know Your Partner, Heart to Heart, dan This or That karena ketiganya menilai kecocokan jawaban dalam pasangan. Perbedaannya hanya pada penentuan subjek, yang diatur lewat parameter `subjectRule`: `ALTERNATE` (satu subjek bergantian), `BOTH` (kedua anggota menjadi subjek sekaligus penebak), dan `NONE` (tanpa subjek).

Higher-Order Component, render props, class component, dan pewarisan komponen tidak dipakai. Custom hook dan komposisi sudah mencukupi. Tambahkan pola lain hanya bila ada dua pemakai nyata.

### 7.4 Model Data

Semua tabel berada pada skema `public` dengan RLS aktif.

- `profiles`: `id` (sama dengan `auth.users.id`), `display_name`, `avatar_color`, `created_at`.
- `categories`: `slug` unik, `name`, `mode_group` (`KEYED`, `PARTNER`, `PREFERENCE`, atau `DRAW`).
- `questions`: `category_id` (FK), `style` (`QUICK` atau `STUDY_CASE`), `context` (cerita situasi, hanya terisi pada Study Case), `text`, `image_path` (path relatif di bucket R2, boleh kosong), `difficulty` (kosong untuk soal tanpa kunci jawaban), `is_active`.
- `choices`: `question_id` (FK), `position` (1 sampai 4), `text`, `is_correct`. Jumlah opsi 4, atau 2 pada kategori `PREFERENCE`.
- `rooms`: `code` unik, `host_id` (FK), `mode`, `category_id` (FK, kosong berarti Mixed), `status`, `round_no`, `total_rounds`, `answer_seconds`, `difficulty`, `lives`, `bot_level`, `is_locked`, `question_style`, `answers_open_at`, `deadline_at`, `question_ids` (jsonb), `seed`, `created_at`, `finished_at`.
- `room_players`: `room_id` (FK), `user_id` (FK, kosong untuk bot), `bot_name`, `team`, `score`, `lives`, `is_ready`, `last_seen_at`, `joined_at`. Unik pada (`room_id`, `user_id`). Check constraint memastikan tepat satu dari `user_id` dan `bot_name` terisi.
- `answers`: `room_id` (FK), `round_no`, `player_id` (FK ke `room_players`), `kind` (`ANSWER`, `GUESS`, atau `SCORE`), `choice_id` (FK, kosong pada `SCORE`), `value` (bilangan bulat, hanya terisi pada `SCORE`), `elapsed_ms`, unik pada (`room_id`, `round_no`, `player_id`, `kind`).
- `drawings`: `room_id` (FK), `round_no`, `player_id` (FK ke `room_players`), `prompt_id` (FK ke `questions`), `strokes` (jsonb), `reaction`, `created_at`, unik pada (`room_id`, `round_no`, `player_id`).

Kolom `kind` membedakan jawaban tentang diri sendiri dan tebakan atas jawaban pasangan. Mode berkunci jawaban dan This or That hanya memakai `ANSWER`. Pada Know Your Partner, subjek menulis `ANSWER` dan penebak menulis `GUESS`. Pada Heart to Heart, setiap pemain menulis keduanya. Arcade Rush menyimpan skor ronde sebagai `SCORE`. Check constraint memastikan `choice_id` terisi pada `ANSWER` dan `GUESS`, serta `value` terisi pada `SCORE`.

Seorang pemain dianggap terhubung bila `last_seen_at` berumur kurang dari 25 detik.

Riwayat pertandingan dibaca dari `rooms` berstatus `FINISHED`, per halaman lewat RPC `list_history` (bagian 9.9). Statistik pemain dihitung dari `room_players` yang memiliki `user_id` melalui agregasi. Jangan membuat tabel riwayat, statistik, atau pengaturan terpisah.

### 7.5 Aturan Supabase

- Berkas SQL di `supabase/migrations/` menjadi satu-satunya sumber skema. Migrasi diterapkan ke `kuvka-dev` lewat MCP Supabase. Perubahan skema dari dasbor dilarang.
- Tipe TypeScript untuk basis data dibuat lewat MCP Supabase dan disimpan di `src/types/database.ts`. Berkas itu tidak disunting dengan tangan.
- Jalankan advisor keamanan dan kinerja pada MCP setelah setiap migrasi, lalu selesaikan temuannya.
- Gunakan dua proyek gratis: `kuvka-dev` dan `kuvka-prod`.
- Aplikasi hanya memuat URL proyek dan kunci publishable. Kunci `service_role` hanya ada sebagai rahasia Edge Function.
- Periksa nama fungsi dan bentuk respons Supabase melalui `search_docs` sebelum menulis kode yang memakainya.

Aturan RLS:

- Setiap tabel mengaktifkan RLS. Tabel tanpa policy tidak dapat dibaca klien.
- Klien tidak menulis ke tabel gim secara langsung. Semua perubahan lewat RPC atau Edge Function (bagian 7.8). Tabel gim tidak memiliki policy `insert`, `update`, dan `delete` untuk peran `authenticated`.
- `profiles`: pemain membaca barisnya sendiri dan baris pemain yang pernah satu room dengannya.
- `rooms`, `room_players`, `drawings`: hanya dapat dibaca anggota room terkait.
- `categories`: dapat dibaca semua pemain yang sudah login.
- `questions`, `choices`, `answers`: tidak dapat dibaca klien. Soal dan hasil ronde dikirim lewat event Realtime, sehingga kunci jawaban tidak pernah sampai ke ponsel sebelum ronde ditutup.
- Policy memakai fungsi bantu `is_room_member(room_id)` ber-`security definer` agar tidak saling memanggil secara rekursif.

### 7.6 Autentikasi

1. Aplikasi meminta ID token Google lewat login native.
2. Aplikasi menukar ID token itu menjadi sesi Supabase dengan `signInWithIdToken`.
3. Trigger pada `auth.users` membuat baris `profiles` dengan `display_name` berisi nama depan dari akun Google.
4. Sesi disimpan terenkripsi di perangkat. Kunci enkripsinya berada di `expo-secure-store`.
5. Setiap RPC, Edge Function, dan channel Realtime memakai sesi tersebut.

Tautan undangan berbentuk `kuvka://r/{code}`. Aplikasi memvalidasi kode dengan pola 6 karakter sebelum memakainya. Pemain yang belum login menyelesaikan login lebih dahulu, lalu aplikasi membuka room tersebut.

Privasi: nama tampilan dapat diganti pemain. Foto profil Google tidak diambil. Avatar dibuat dari inisial dengan warna palet.

Pengaktifan penyedia Google, client ID, dan skema tautan dikerjakan pemilik proyek di dasbor Supabase dan Google Cloud.

### 7.7 Realtime

Satu room memakai satu channel privat bernama `room:{room_id}`. Hanya anggota room yang dapat berlangganan, dijaga oleh policy pada `realtime.messages`.

Transport memakai WebSocket:

- Semua kejadian langsung berjalan lewat WebSocket (WSS) milik Supabase Realtime. Polling, long polling, dan Server-Sent Events dilarang.
- Aplikasi membuat satu klien Supabase dan satu koneksi WebSocket yang dipakai semua channel. Aplikasi tidak membuka WebSocket mentah dan tidak memakai pustaka WebSocket lain.
- Klien tidak menunggu kejadian dengan memanggil RPC berulang. RPC dan Edge Function hanya dipanggil karena aksi pemain, tenggat, atau penyambungan ulang.
- Saat WebSocket putus, aplikasi menyambung ulang dengan jeda 1, 2, 4, lalu 8 detik (bagian 19.5), lalu mengambil snapshot lewat `get_room_state`.

| Asal | Event | Isi |
|---|---|---|
| Server | `room.state` | Snapshot lengkap room: pengaturan, pemain, tim, status |
| Server | `round.started` | Soal, cerita situasi, opsi tanpa kunci jawaban, `answers_open_ms`, `deadline_ms`, `server_now_ms`, daftar penjawab, `bot_lock_ms`. Doodle Date membawa tema. Arcade Rush membawa `seed` |
| Server | `round.closed` | Jawaban benar atau kecocokan, skor ronde, sisa nyawa, klasemen, alamat gambar soal berikutnya |
| Server | `game.finished` | Klasemen akhir dan pemenang |
| Klien | `arcade.scores` | Skor terkini pengirim selama ronde arcade |
| Klien | Presence | Tanda hadir untuk indikator daring di layar |

Aturan Realtime:

- Event server dikirim dari dalam fungsi basis data pada transaksi yang sama dengan perubahan datanya. Event tidak terkirim bila transaksi gagal.
- Rincian jawaban Heart to Heart dikirim pada channel pasangan `room:{room_id}:team:{team}`, sehingga pasangan lain tidak menerimanya.
- Event bukan sumber kebenaran. Klien mengambil snapshot lewat RPC `get_room_state` saat channel tersambung kembali, saat aplikasi kembali ke latar depan, dan saat tenggat lewat 2 detik tanpa event.
- Setiap event membawa `round_no`. Klien mengabaikan event dengan `round_no` yang lebih lama dari state saat ini.
- Klien mengirim RPC `heartbeat` setiap 10 detik untuk memperbarui `last_seen_at`. Presence hanya dipakai untuk tampilan, tidak untuk keputusan server.
- Satu layar berlangganan lewat hook `useRoomChannel`, yang menutup channel saat layar ditinggalkan.

### 7.8 Logika Server

Fungsi Postgres (RPC), semuanya ber-`security definer` dengan `search_path` kosong:

| RPC | Kegunaan |
|---|---|
| `create_room` | Membuat room dan menjadikan pemanggil sebagai host |
| `join_room(code)` | Bergabung ke room, menolak bila penuh, dikunci, atau sudah mulai |
| `leave_room`, `kick_player` | Keluar atau mengeluarkan pemain, memindahkan host bila perlu |
| `select_team`, `set_ready` | Memilih tim dan mengubah status siap |
| `add_bot`, `remove_bot` | Mengelola bot oleh host |
| `submit_answer` | Menyimpan jawaban pertama, mengembalikan tanda semua pemain sudah menjawab |
| `submit_drawing`, `react_drawing` | Menyimpan goresan dan reaksi |
| `submit_arcade_score` | Menyimpan skor arcade terakhir dengan upsert |
| `heartbeat` | Memperbarui `last_seen_at` |
| `get_room_state` | Mengembalikan snapshot room dalam satu panggilan |
| `get_profile_summary`, `update_profile`, `delete_drawing` | Data profil dan penghapusan gambar |
| `list_gallery`, `list_history` | Daftar berhalaman dengan kursor: menerima `p_limit` dan `p_cursor`, mengembalikan `items` dan `next_cursor` (bagian 9.9) |
| `apply_settings`, `apply_round_start`, `apply_round_result` | Hanya dapat dipanggil peran `service_role` dari Edge Function |

Edge Function `game-engine` menerima empat aksi dari klien yang sudah login:

| Aksi | Pemanggil | Kerja |
|---|---|---|
| `configure` | Host | Memvalidasi Room Settings dengan `validateSettings`, lalu memanggil `apply_settings` |
| `start` | Host | Memeriksa syarat mulai, memilih soal, lalu memanggil `apply_round_start` |
| `close` | Anggota mana pun | Menghitung hasil ronde dengan strategi mode dan simulasi bot, lalu memanggil `apply_round_result` |
| `next` | Anggota mana pun | Memulai ronde berikutnya atau menutup pertandingan |

Aturan logika server:

- Edge Function memeriksa keanggotaan dan hak host dari sesi pemanggil sebelum bekerja.
- Seluruh perhitungan aturan berada di `@game`. Edge Function hanya membaca data, memanggil `@game`, dan menulis lewat satu RPC `apply_*`.
- Setiap `apply_*` memakai compare-and-set pada `status` dan `round_no`. Pemanggil yang kalah berhenti tanpa efek, sehingga aksi `close` dan `next` aman dipanggil beberapa klien sekaligus.
- Klien memanggil `close` saat tenggat tiba atau saat `submit_answer` menandai semua pemain sudah menjawab. Server menolak `close` bila kedua syarat itu belum terpenuhi.
- Tenggat ditetapkan dari `now()` basis data. Jam ponsel tidak dipakai untuk keputusan apa pun.
- Edge Function `delete-account` menghapus akun, profil, dan gambar milik pemanggil.

### 7.9 Sumber Daya Luar

- Aplikasi hanya terhubung ke Supabase, domain bucket R2, dan layanan login Google.
- Fon, ikon aplikasi, dan layar pembuka disimpan di `assets/` dan ikut dalam paket aplikasi.
- Maskot, shape buddies, dan ikon antarmuka digambar dengan `react-native-svg`.
- Semua gambar lain (bendera, gambar soal, ilustrasi) disimpan di Cloudflare R2 (bagian 7.11).
- WebView tidak dipakai.
- Bila berkas fon atau gambar belum tersedia, ikuti alur pada bagian 18. Jangan mengunduhnya.

### 7.10 Bank Soal di Supabase

Pemilik proyek menyunting soal langsung di Table Editor dasbor Supabase.

Kolom yang boleh disunting:

| Tabel | Kolom | Keterangan |
|---|---|---|
| `categories` | `name` | Nama tampilan kategori. `slug` dan `mode_group` tidak diubah |
| `questions` | `style`, `context`, `text`, `image_path`, `difficulty`, `is_active`, `category_id` | Batas panjang mengikuti gaya soal (bagian 4.16) |
| `choices` | `text`, `is_correct`, `position` | Paling panjang 24 karakter pada Quick dan 90 karakter pada Study Case |

Penjagaan di tingkat basis data, agar suntingan dari dasbor tidak merusak gim:

- Kolom `is_active`, `is_correct`, dan `position` memiliki nilai bawaan, sehingga baris baru dari dasbor langsung sah.
- Check constraint: `text` tidak kosong, `position` bernilai 1 sampai 4, panjang `choices.text` paling banyak 90, panjang `questions.text` paling banyak 90 pada `QUICK` dan 140 pada `STUDY_CASE`, panjang `context` paling banyak 240, serta `context` kosong pada `QUICK`.
- Constraint unik pada (`question_id`, `position`).
- Indeks unik parsial pada `choices(question_id)` dengan syarat `is_correct = true`, sehingga satu soal memiliki paling banyak satu kunci jawaban.
- Check constraint pada `difficulty` dan `mode_group` membatasi nilai pada pilihan yang sah.
- Foreign key dari `answers` dan `drawings` ke soal memakai `on delete restrict`.

Penjagaan saat bermain:

- Fungsi `list_playable_question_ids` hanya memilih soal yang layak main: aktif, jumlah opsi sesuai kategori, tepat satu kunci jawaban pada kategori `KEYED`, dan memuat `{subject}` pada kategori `PARTNER`. Pemeriksaan berjalan dalam satu query. O(n) untuk n soal pada kategori.
- Tema pada kategori `DRAW` layak main bila aktif, tidak memiliki opsi, dan teksnya paling panjang 24 karakter pada Quick atau 90 karakter pada Study Case.
- Soal Study Case layak main bila `context` terisi dan semua batas panjang bagian 4.16 terpenuhi. Batas opsi diperiksa di sini karena bergantung pada gaya soal induknya.
- Soal yang tidak layak main dilewati tanpa menghentikan pertandingan.
- View `question_health` menampilkan soal tidak layak main beserta alasannya. Pemilik proyek membukanya di Table Editor setelah menyunting.

Aturan penyuntingan:

- Soal tidak dihapus. Soal yang tidak dipakai dinonaktifkan dengan `is_active = false`, karena jawaban pada riwayat pertandingan masih merujuk opsinya.
- Soal baru dibuat dengan `is_active = false`, lalu diaktifkan setelah semua opsinya terisi.
- Penanda `{subject}` pada soal kategori `PARTNER` dipertahankan saat teks disunting.
- Perubahan teks berlaku mulai ronde berikutnya. Perubahan `is_active` berlaku mulai pertandingan berikutnya.
- Struktur tabel hanya diubah melalui migrasi.
- Teks soal tidak disimpan di cache aplikasi agar suntingan langsung terbaca.

### 7.11 Cloudflare R2

- Semua gambar konten disimpan pada satu bucket publik bernama `kuvka-assets`.
- Alamat dasar bucket berada pada variabel `EXPO_PUBLIC_ASSET_BASE_URL`.
- Struktur folder: `flags/`, `questions/`, dan `illustrations/`.
- Basis data hanya menyimpan path relatif, contoh `flags/jp.svg`. Alamat lengkap dibentuk oleh satu fungsi `buildAssetUrl(path)`.
- Gambar ditampilkan dengan `expo-image` memakai cache disk, sehingga gambar yang sama tidak diunduh dua kali.
- Berkas di bucket tidak ditimpa. Gambar pengganti diunggah dengan nama baru bersufiks versi, contoh `eiffel-v2.webp`, lalu `image_path` diperbarui.
- Pemilik proyek mengunggah berkas lewat dasbor Cloudflare. Kunci akses R2 tidak disimpan di repositori, di aplikasi, atau di Edge Function.
- Claude tidak dapat memeriksa isi bucket. Status unggahan dicatat pemilik proyek di `ASSETS.md`.
- Bila gambar gagal dimuat, aplikasi menampilkan kotak `pink-100` polos dan gim tetap berjalan.
- Gambar buatan pemain pada Doodle Date tidak masuk ke R2. Gambar itu disimpan sebagai data goresan di tabel `drawings` (bagian 4.14).

## 8. Pencegahan Race Condition

Server menjadi satu-satunya sumber kebenaran. Aplikasi hanya menampilkan state dan mengirim niat pemain.

| Risiko | Penanganan |
|---|---|
| Lima pemain bergabung serentak | `join_room` mengunci baris `rooms` dengan `for update`, menghitung pemain, lalu menyisipkan |
| Pemain mengirim jawaban ganda | Constraint unik (`room_id`, `round_no`, `player_id`, `kind`) dan `on conflict do nothing` |
| Jawaban masuk setelah tenggat | `submit_answer` memeriksa status, nomor ronde, dan `deadline_at` terhadap `now()` di bawah kunci baris `rooms` |
| Jawaban masuk saat waktu baca belum habis | `submit_answer` menolak kiriman sebelum `answers_open_at`. Bonus kecepatan dihitung sejak waktu itu |
| Tebakan dikirim sebelum jawaban sendiri | Server menolak `GUESS` bila baris `ANSWER` pemain tersebut belum ada pada ronde yang sama |
| Pemain di luar giliran mengirim jawaban | Server memeriksa daftar penjawab ronde yang tersimpan saat ronde dimulai |
| Empat klien memanggil `close` bersamaan | `apply_round_result` memakai `update … where status = … and round_no = … returning`. Pemanggil yang memperoleh 0 baris berhenti tanpa efek |
| Jawaban bot tertulis dua kali | Jawaban bot hanya ditulis oleh `apply_round_result` yang memenangkan compare-and-set |
| Host menambah bot saat pemain bergabung | `add_bot` dan `join_room` memakai kunci baris `rooms` yang sama |
| Pengaturan berubah saat pertandingan dimulai | `apply_settings` dan `apply_round_start` memeriksa status `LOBBY` di bawah kunci baris `rooms` |
| Pembaruan skor bersamaan | `score = score + delta` dalam satu perintah `update` |
| Jam ponsel dimanipulasi | `elapsed_ms` dihitung server dari `now()` dan `deadline_at`. Stempel waktu klien diabaikan |
| Gambar dikirim dua kali | Constraint unik (`room_id`, `round_no`, `player_id`) pada `drawings` dan `on conflict do nothing` |
| Skor arcade dari dua kiriman berurutan | Satu perintah `insert … on conflict do update` per kiriman |
| Skor arcade masuk setelah ronde ditutup | `submit_arcade_score` memeriksa status, nomor ronde, dan tenggat ditambah 2 detik |
| Batas 100 gambar terlampaui oleh dua pertandingan serentak | Penghapusan gambar terlama berjalan dalam transaksi penyimpanan dengan kunci baris `profiles` |
| Rincian jawaban bocor ke pasangan lain | Rincian pilihan hanya dikirim pada channel pasangan terkait |
| Event Realtime hilang atau datang terlambat | Klien mengambil snapshot ulang dan mengabaikan event dengan `round_no` lama (bagian 7.7) |
| Dua perangkat memakai akun yang sama | Satu baris `room_players` per akun. Kedua perangkat menampilkan state yang sama, dan jawaban pertama yang sampai berlaku |
| State basi di komponen | Aksi store membaca state terbaru lewat `get()`. Efek membersihkan pengatur waktu dan langganan saat komponen dilepas |

Urutan penguncian selalu `rooms` lalu `room_players` untuk mencegah deadlock. SQL dinamis tidak dipakai.

## 9. Standar Kode

### 9.1 Prinsip

- **KISS**: pilih solusi paling sederhana yang lulus uji.
- **DRY**: logika yang muncul dua kali dipindahkan ke satu fungsi. Konstanta dan aturan gim berada di `@game`.
- **YAGNI**: jangan menulis kode untuk kebutuhan yang belum diminta.
- **Tanpa dead code**: hapus fungsi, impor, variabel, komponen, gaya, dan berkas yang tidak terpakai. Kode yang dinonaktifkan dengan komentar harus dihapus.
- **Single Responsibility**: satu komponen mengerjakan satu hal. Komponen besar dipecah menjadi komponen kecil yang dapat dipakai ulang.

### 9.2 Format

- ESLint dan Prettier menangani lint dan format dengan panjang baris 100 karakter. Keduanya berjalan otomatis sebelum commit.
- TypeScript berjalan pada mode strict. Tipe `any`, `@ts-ignore`, dan penegasan `as` tanpa alasan dilarang.
- Semua fungsi yang diekspor memiliki tipe parameter dan tipe nilai balik.
- Fungsi berisi paling banyak 30 baris dan 4 parameter. Objek props dihitung sebagai satu parameter. Kedalaman indentasi paling banyak 3 tingkat.
- Satu berkas komponen berisi paling banyak 150 baris. Komponen yang melampauinya dipecah.
- Gunakan early return untuk menghindari `else` bersarang.
- Angka dan string ajaib dilarang. Gunakan konstanta atau tipe union.
- Semua komponen berupa function component. Class component tidak dipakai.
- Gaya ditulis dengan `StyleSheet.create` pada berkas `.styles.ts`. Gaya inline dan gaya global dilarang. Nilai dinamis diteruskan lewat array gaya.
- State tidak diubah secara langsung. Perubahan selalu lewat setter atau aksi store.
- State dibuat sekecil mungkin. Nilai turunan dihitung saat render atau lewat selector.
- `console.log` tidak masuk ke commit.
- SQL ditulis dengan kata kunci huruf kecil dan satu klausa per baris.

### 9.3 Penamaan

| Unsur | Gaya | Contoh |
|---|---|---|
| Komponen | `PascalCase` | `AnswerCard` |
| Layar | `PascalCase` berakhiran `Screen` | `LobbyScreen` |
| Hook | `camelCase` berawalan `use` | `useRoomChannel` |
| Store | `use<Nama>Store` | `useRoomStore` |
| Fungsi dan variabel | `camelCase` | `submitAnswer` |
| Konstanta | `UPPER_SNAKE_CASE` | `MAX_PLAYERS_PER_ROOM` |
| Tipe dan interface | `PascalCase` tanpa awalan `I` | `RoomState` |
| Nama rute | `PascalCase` | `Lobby` |
| Prop callback | `on<Kejadian>` | `onSelect` |
| Handler di dalam komponen | `handle<Kejadian>` | `handleSelect` |
| Event Realtime | `objek.aksi` | `round.started` |
| Tabel, kolom, dan fungsi SQL | `snake_case` | `room_players`, `join_room` |
| Edge Function | `kebab-case` | `game-engine` |

Fungsi diawali kata kerja. Boolean diawali `is`, `has`, atau `can`. Aturan bahasa untuk setiap unsur berada pada bagian 9.7.

Penamaan berkas:

| Jenis berkas | Gaya | Contoh |
|---|---|---|
| Komponen | `PascalCase.tsx` di dalam folder bernama sama | `AnswerCard/AnswerCard.tsx` |
| Gaya | `<Nama>.styles.ts` | `AnswerCard.styles.ts` |
| Uji | `<Nama>.test.tsx` atau `<nama>.test.ts` | `AnswerCard.test.tsx`, `scoring.test.ts` |
| Layar | `<Nama>Screen.tsx` | `LobbyScreen.tsx` |
| Hook | `use<Nama>.ts` | `useCountdown.ts` |
| Service, store, util, dan modul `@game` | `camelCase.ts` | `roomService.ts`, `modeRules.ts` |
| Migrasi | `<stempel_waktu>_<kata_kerja>_<objek>.sql` | `20261112090000_add_room_settings.sql` |
| Edge Function | Folder `kebab-case` berisi `index.ts` | `game-engine/index.ts` |
| Gambar dan fon | `kebab-case`, sufiks versi bila diganti | `eiffel-tower-v2.webp` |
| Dokumen di akar repositori | Huruf kapital | `README.md`, `ASSETS.md` |

Nama berkas memakai kata benda atau kata kerja utuh. Singkatan yang tidak umum, angka urut tanpa makna, dan nama seperti `utils2.ts`, `NewLobby.tsx`, atau `final.styles.ts` dilarang.

### 9.4 Komentar

- Setiap fungsi, komponen, hook, dan fungsi SQL memiliki tepat satu komentar satu baris di atas deklarasinya.
- Komentar berbahasa Indonesia, diawali huruf kapital, dan memuat paling banyak 30 kata.
- Huruf kapital hanya dipakai pada awal kalimat dan nama diri.
- JSDoc, komentar blok, komentar banyak baris, dan komentar di ujung baris kode dilarang.
- Komentar menjelaskan tujuan fungsi. Bila fungsi memuat perulangan, query, atau panggilan jaringan, akhiri komentar dengan kompleksitasnya.
- TypeScript memakai `//`. SQL memakai `--`. Komentar di dalam JSX tidak dipakai.

```ts
// Kirim jawaban pemain lewat RPC lalu kembalikan tanda semua pemain sudah menjawab. O(1)
export async function submitAnswer(input: SubmitAnswerInput): Promise<boolean> {
  const { data, error } = await supabase.rpc('submit_answer', input);
  if (error) throw toAppError(error);
  return data.all_answered;
}
```

```sql
-- Simpan jawaban pertama pemain di bawah kunci room lalu tandai bila semua sudah menjawab. O(p)
create function public.submit_answer(p_room_id uuid, p_round_no int, p_kind text, p_choice_id bigint)
```

### 9.5 Kompleksitas

- Catat kompleksitas waktu dalam notasi Big O pada komentar fungsi yang relevan.
- Batas atas per operasi realtime: O(p) dengan p jumlah pemain (maksimum 4).
- Pemilihan soal mengambil daftar ID layak main, lalu mengambil contoh acak di `@game`: O(k) untuk k soal. `order by random()` dilarang.
- Pencarian keanggotaan memakai `Set` atau `Map`. Perulangan bersarang atas data yang sama dilarang bila ada alternatif O(n).
- Daftar panjang memakai `FlatList` dengan `keyExtractor` yang stabil. `ScrollView` berisi `map` hanya untuk daftar pendek yang panjangnya tetap. Daftar yang dapat tumbuh diambil per halaman dari backend (bagian 9.9).

### 9.6 Query Basis Data

- N+1 dilarang. Query tidak dijalankan di dalam perulangan, baik di SQL, Edge Function, maupun aplikasi.
- Satu layar mengambil datanya dengan satu RPC yang mengembalikan data siap pakai.
- Snapshot room dibentuk `get_room_state` dengan paling banyak 2 query.
- Sisipan massal memakai satu perintah `insert` dengan banyak baris.
- Query menyebut kolom yang dibutuhkan. `select *` dilarang.
- Event Realtime membawa data yang dibutuhkan layar, sehingga klien tidak mengambil ulang data setelah setiap event.
- Indeks: `questions(category_id, is_active)`, `rooms(code)`, `rooms(status, created_at)`, `room_players(room_id)`, `room_players(user_id, joined_at desc, id desc)` untuk kursor riwayat, `answers(room_id, round_no)`, `drawings(player_id, created_at desc, id desc)` untuk kursor Gallery.

### 9.7 Bahasa

Seluruh isi berkas dan nama berkas ditulis dalam bahasa Inggris. Bahasa Indonesia hanya muncul pada tiga tempat: komentar kode, teks antarmuka, dan isi soal.

| Unsur | Bahasa | Catatan |
|---|---|---|
| Nama berkas dan direktori | Inggris | Mengikuti tabel penamaan berkas bagian 9.3 |
| Identifier (variabel, fungsi, komponen, tipe, konstanta) | Inggris | Tanpa campuran, contoh `playerCount`, tidak `jumlahPemain` |
| Nama tabel, kolom, constraint, indeks, dan fungsi SQL | Inggris | Contoh `questions.is_active` |
| Nilai union dan enum | Inggris | Contoh `LOBBY`, `SPEED_BATTLE`, `EASY` |
| Slug kategori dan folder bucket | Inggris | Contoh `general-knowledge`, `flags/` |
| Nama rute dan event Realtime | Inggris | Contoh `Lobby`, `round.started` |
| Kode galat | Inggris, `UPPER_SNAKE_CASE` | Contoh `ROOM_FULL`, `ROOM_LOCKED`, `NOT_HOST` |
| Pesan exception dan log | Inggris | Ditujukan kepada pengembang |
| Nama uji | Inggris | Contoh `joins room when a slot is free` |
| Pesan commit, nama branch, judul pull request | Inggris | Conventional Commits |
| `README.md`, `ASSETS.md`, `.env.example` | Inggris | Hanya `CLAUDE.md` dan `PRD.md` yang berbahasa Indonesia |
| Komentar kode | Indonesia | Mengikuti bagian 9.4 |
| Teks antarmuka | Indonesia santai dengan istilah Inggris | Hanya berada di `src/copy/copy.ts`, mengikuti bagian 5 |
| Isi soal dan opsi | Indonesia | Hanya berada di basis data, mengikuti bagian 4.12 |

Aturan pelengkap:

- Teks antarmuka tidak ditulis langsung di komponen, layar, atau service. Semuanya dibaca dari `copy.ts`.
- Nama konstanta di `copy.ts` berbahasa Inggris, contoh `ROOM_FULL: 'Room-nya udah penuh'` dan `WAITING_HOST: 'Nunggu host mulai game ya'`.
- Server mengirim kode galat berbahasa Inggris. Aplikasi memetakan kode itu ke teks di `copy.ts`.
- Komentar memakai bahasa Indonesia baku. Istilah teknis yang lazim tetap dalam bahasa Inggris, contoh "Kunci baris room sebelum menghitung pemain".
- Komentar tidak mengulang nama fungsi dalam terjemahan. Komentar menyebut tujuan atau alasan.
- Komentar `TODO`, `FIXME`, dan catatan pribadi dilarang. Pekerjaan tertunda dilaporkan pada akhir tugas.
- Ejaan mengikuti bahasa Inggris Amerika, contoh `color` dan `initialize`.
- Unit test `fileNaming.test.ts` memeriksa pola nama berkas pada `src/` dan `supabase/`.

### 9.8 Pola React Native

Praktik yang dipakai:

| Topik | Aturan |
|---|---|
| State | React Context untuk tema dan pengaturan perangkat. Zustand untuk room dan sesi. Komponen membaca store lewat selector agar hanya dirender ulang saat bagian itu berubah |
| Pemanggilan data | Semua lewat `services` dengan klien Supabase. Service mengubah galat menjadi `AppError` berkode |
| Navigasi | Stack dan nama rute didefinisikan di `src/navigation/`. Layar tidak menyimpan string rute sendiri |
| Penanganan galat | Service memakai `try...catch` dan melempar `AppError`. Satu Error Boundary di akar aplikasi menampilkan layar "Ups, ada yang salah" |
| Render ulang | Komponen butir daftar dibungkus `React.memo`. `useCallback` dan `useMemo` dipakai saat nilainya diteruskan ke komponen ter-memo atau perhitungannya mahal |
| Memori | Setiap efek membersihkan listener, pengatur waktu, dan langganan channel pada fungsi cleanup |
| Pemuatan malas | Layar Doodle Date, Arcade Rush, dan Gallery dimuat dengan `React.lazy` dan `Suspense` |
| Masukan cepat | Tombol kirim jawaban menolak ketukan kedua. Kiriman skor arcade dibatasi dengan throttle |
| Validasi masukan | Nama tampilan dan kode room divalidasi di aplikasi dan diperiksa lagi di server |

Anti-pola yang dilarang:

- Berkas komponen panjang dan komponen bersarang dalam.
- Mengubah state secara langsung.
- Gaya inline dan gaya global.
- Fungsi atau objek baru dibuat pada setiap render lalu diteruskan ke butir daftar.
- Optimasi sebelum ada bukti lambat pada perangkat acuan.
- Logika bisnis di dalam komponen. Tempatnya di hook, store, atau `@game`.

Hal khusus platform:

- Orientasi dikunci tegak pada `app.config.ts`.
- Tata letak memakai flex dan `useWindowDimensions` untuk lebar 320 sampai 430 dp. Ukuran tetap hanya untuk ikon dan avatar.
- Setiap layar memakai area aman dari `react-native-safe-area-context`.
- Perbedaan Android dan iOS ditangani lewat `Platform.select` di berkas gaya, tidak dengan berkas terpisah.
- Skala fon sistem dihormati sampai 1,3 kali lewat `maxFontSizeMultiplier`.
- Status jaringan dibaca dari NetInfo. Saat luring, aplikasi menampilkan layar luring dan mencoba lagi saat jaringan kembali.
- Tombol kembali Android pada layar permainan membuka dialog konfirmasi keluar.

### 9.9 Paginasi dan Pengambilan Data

Aturan ini berlaku untuk setiap daftar yang dapat bertambah panjang: riwayat main, Gallery, dan daftar lain yang ditambahkan kemudian.

- Aplikasi selalu meminta data ke backend per halaman. Memuat seluruh data di awal lalu memotongnya di klien dilarang.
- Satu panggilan RPC mengembalikan satu halaman. Layar memanggil halaman pertama saat dibuka. Halaman berikutnya hanya diminta saat pemain menggulir mendekati ujung daftar (`onEndReached` pada `FlatList`, `onEndReachedThreshold` 0,5).
- Paginasi memakai kursor (keyset), bukan `offset`. Kursor berisi (`created_at`, `id`) dari baris terakhir halaman sebelumnya. `offset` dilarang karena biayanya naik seiring jumlah halaman dan hasilnya bergeser saat ada baris baru.
- RPC menerima `p_limit` dan `p_cursor`, lalu mengembalikan `items` dan `next_cursor` (kosong bila data habis). Server membatasi `p_limit` paling banyak 50. Query mengambil `p_limit + 1` baris untuk mengetahui ada tidaknya halaman berikutnya, tanpa `count(*)`.
- Urutan query sama dengan urutan indeks kursor (bagian 9.6). Satu halaman berbiaya O(log n + limit).
- Ukuran halaman: riwayat main 20 baris, Gallery 12 pasang gambar. Riwayat singkat di Beranda berisi 5 baris tanpa halaman lanjutan.
- Penyaringan dan pengurutan dikerjakan server lewat parameter RPC, contoh `p_mode`. Klien tidak menyaring daftar yang sudah dimuat sebagai pengganti filter server.
- Klien menambahkan halaman baru ke akhir daftar, membuang baris ber-`id` ganda, dan mengambil ulang halaman pertama saat pemain menarik layar untuk menyegarkan.
- Klien menolak panggilan ganda: `onEndReached` diabaikan selama satu panggilan berjalan atau saat `next_cursor` kosong.
- Kaki daftar menampilkan indikator memuat. Bila satu halaman gagal, baris galat dengan "Coba Lagi" tampil dan halaman yang sudah termuat tetap terlihat.
- Daftar kecil berukuran tetap, seperti 4 pemain, 8 mode, 6 warna, dan opsi soal, tidak berhalaman.
- Unit test service memeriksa bahwa kursor diteruskan dengan benar dan tidak ada panggilan baru saat `next_cursor` kosong.

## 10. Panduan UI/UX

Muat skill `high-end-visual-design` dan `design-taste-frontend` sebelum mengerjakan bagian ini. Bila arahan skill berbeda dengan token di bawah, token di bawah yang berlaku.

### 10.1 Arah Visual

- Kesan: imut, ceria, hangat, dan rapi, seperti aplikasi ilustratif bermaskot. Rincian gaya berada pada bagian 10.6.
- Sasaran rasa adalah imut untuk orang dewasa muda. Hindari stereotip dan elemen yang terasa seperti aplikasi balita, misalnya huruf balok warna-warni.
- Soft pink terang mendominasi latar, permukaan, dan tombol. Kontras dijaga oleh teks `plum-900`, tanpa pink gelap.
- Bentuk membulat dan gemuk, warna datar tanpa gradien, ruang kosong lapang, dan ilustrasi vektor sederhana.
- Animasi kecil memberi rasa senang: opsi terpilih memantul halus, confetti lembut saat "It's a Match!" dan "Winner".
- Setiap keputusan visual tunduk pada anggaran performa bagian 19. Efek yang melanggar anggaran dibuang, walaupun disarankan oleh skill desain.

### 10.2 Token Desain

| Token | Nilai | Pemakaian |
|---|---|---|
| `pink-50` | `#FFF7FA` | Latar layar |
| `pink-100` | `#FFEAF2` | Cip, slot kosong, lintasan bilah waktu |
| `pink-200` | `#FFD6E5` | Soft pink utama: latar hero, kartu sorotan, isi kartu terpilih |
| `pink-300` | `#FFB8D2` | Blob di atas latar hero, garis tepi tombol sekunder, badan Kuvi |
| `pink-400` | `#FF9EC0` | Isi tombol utama dan bilah waktu |
| `pink-500` | `#FF7FAE` | Warna pink paling pekat: garis tepi terpilih, bayangan tombol utama, pipi, hati |
| `plum-900` | `#4A1D35` | Semua teks utama dan ikon |
| `plum-600` | `#7A4A63` | Teks sekunder |
| `cream` | `#FFFDF9` | Permukaan kartu |
| `periwinkle-300` | `#B9C2FF` | Aksen kontras: skor, cip BOT, tombol ajakan, Kavi |
| `butter-300` | `#FFE08A` | Team A, cip kategori, bintang, hati emas |
| `mint-300` | `#A8E6CF` | Status benar dan Ready, daun, dekorasi |
| `lavender-200` | `#E9DDFB` | Team B, kartu informasi |
| `success` | `#5CC9A7` | Garis tepi jawaban benar |
| `warning` | `#B45309` | Garis tepi sisa waktu di bawah 3 detik |
| `danger` | `#B91C1C` | Garis tepi pesan galat |
| Fon display | Lilita One (self-hosted), cadangan fon sistem tebal | Judul layar, nama gim, label tombol utama, angka skor |
| Fon teks | Plus Jakarta Sans (self-hosted), cadangan fon sistem | Semua teks lain |
| Radius | 24 px (kartu), 9999 px (tombol) | Komponen |
| Skala spasi | 4, 8, 12, 16, 24, 32, 48 px | Seluruh tata letak |

Token didefinisikan satu kali di `src/theme/tokens.ts`. Nilai heksadesimal tidak ditulis langsung di komponen atau berkas gaya. Semua ukuran px pada dokumen ini berarti dp di React Native.

Aturan palet terang:

- Palet tidak memuat pink gelap. `pink-500` adalah pink paling pekat yang boleh dipakai.
- Semua teks dan ikon memakai `plum-900` atau `plum-600`. Warna pink, periwinkle, butter, dan mint hanya menjadi isi bidang, tidak menjadi warna teks.
- Teks putih tidak dipakai, karena kontrasnya tidak memenuhi WCAG AA di atas warna terang.
- `success`, `warning`, dan `danger` hanya dipakai sebagai garis tepi atau ikon, selalu disertai teks `plum-900`.
- Tombol utama memakai satu bayangan bawah padat setinggi 5 px berwarna `pink-500` agar terasa empuk. Bayangan itu tidak dianimasikan. Saat ditekan, tombol bergeser turun melalui `transform`.

### 10.3 Prinsip Interaksi

- Mobile-first dengan lebar dasar 360 px dan satu aksi utama per layar.
- Target sentuh minimal 48 × 48 px dengan jarak antaropsi minimal 12 px.
- Kontras teks memenuhi WCAG 2.1 AA.
- Status benar dan salah ditandai dengan warna, ikon, dan teks sekaligus.
- Animasi berdurasi 150 sampai 250 ms dan dimatikan saat pengaturan kurangi gerak pada sistem aktif.
- Sisa waktu tampil sebagai bilah dan angka. Klien menghitungnya dari `deadline_ms` dikurangi selisih jam server.
- Jawaban salah ditampilkan dengan nada netral, tanpa warna merah menyala dan tanpa bunyi yang mengejutkan.

### 10.4 Layar

1. **Login**: logo, slogan, tombol "Masuk dengan Google".
2. **Beranda**: tombol "Buat Room", kolom "Masukkan kode room", tautan "Gallery", riwayat 5 pertandingan terakhir.
3. **Lobi**: kode room dengan tombol "Salin Kode" dan "Ajak Teman" (lembar bagikan bawaan ponsel), 4 slot pemain, pemilih tim, ringkasan pengaturan, tombol "Room Settings" untuk host, tombol "Mulai Game".
4. **Room Settings**: bottom sheet berisi pemilih mode, kategori, dan pengaturan lain sesuai bagian 4.10.
5. **Hitung mundur**: "Get Ready!" lalu 3, 2, 1, "Go!".
6. **Soal**: nomor ronde, bilah waktu, teks soal, gambar bila ada, opsi jawaban, indikator pemain yang sudah "Locked in!", nyawa pada Survival, label giliran pada Tag Team.
7. **Hasil ronde**: jawaban benar atau status match, tambahan skor, klasemen.
8. **Hasil akhir**: pemenang, skor akhir, persentase kekompakan pada mode pasangan, tombol "Main Lagi" dan "Balik ke Home".

9. **Kanvas Doodle Date**: tema di atas, kanvas persegi selebar layar, bilah alat di bawah (warna, ukuran kuas, "Undo", "Clear"), tombol "Done".
10. **Arena Arcade Rush**: kanvas gim berasio 2:3, HUD berisi skor, combo, dan sisa waktu, papan skor lawan berukuran kecil di atas.
11. **Gallery**: kisi pasangan gambar dengan tema, tanggal, reaksi, tombol "Simpan Gambar" dan "Hapus".

Setiap layar memiliki keadaan memuat, kosong, galat, dan menyambung ulang. Layar memuat pertama menampilkan "Lagi nyiapin game kamu…" selama sesi dipulihkan dan data pertama diambil. Proyek Supabase gratis yang baru bangun dari jeda dapat membuat langkah ini lebih lama.

### 10.5 Bentuk Tombol dan Komponen

Setiap komponen dibuat satu kali di `src/components/` dan dipakai ulang di semua layar.

| Komponen | Bentuk | Ukuran | Tampilan |
|---|---|---|---|
| Tombol utama | Pil (radius 9999 px) | Tinggi 56 px, lebar penuh pada ponsel | Latar `pink-400`, teks `plum-900` fon display 20 px, bayangan bawah padat 5 px `pink-500`. Di atas latar hero, tombol pendampingnya berlatar putih dengan teks `plum-900` |
| Tombol sekunder | Pil | Tinggi 56 px | Latar `cream`, garis tepi 2 px `pink-300`, teks `plum-900` |
| Tombol teks | Tanpa latar | Tinggi 48 px | Teks `plum-900` bergaris bawah |
| Tombol ikon | Lingkaran | 48 × 48 px | Latar `pink-100`, ikon `plum-900` |
| Kartu jawaban | Persegi panjang membulat (radius 20 px) | Tinggi minimal 64 px | Latar `cream`, lencana lingkaran A, B, C, D di kiri, teks rata kiri |
| Kartu This or That | Persegi panjang membulat (radius 28 px) | Tinggi minimal 120 px, dua kartu bertumpuk | Teks di tengah, cip lingkaran "or" di antara kedua kartu |
| Kartu mode | Persegi panjang membulat (radius 24 px) | 140 × 160 px, gulir mendatar | Ikon, nama mode, syarat peserta |
| Segmented control | Pil dengan penanda geser | Tinggi 44 px | Dipakai pada Rounds, Answer Time, Difficulty, Lives, Bot Level |
| Sakelar | Pil 52 × 32 px dengan kenop lingkaran | Area sentuh 48 px | Dipakai pada Lock Room |
| Slot pemain | Lingkaran avatar | 64 px | Slot kosong bergaris putus-putus dengan ikon tambah |
| Cip | Pil kecil | Tinggi 24 px | Label "BOT", "Host", "Ready", nama tim |
| Nyawa | Ikon hati | 20 px | Hati terisi `pink-500`, hati kosong `pink-200` |
| Penanda langkah | Dua pil pendek berdampingan | 32 × 6 px per pil | Langkah aktif `pink-500`, langkah lain `pink-300`, disertai teks "Step 1/2" |
| Kartu perbandingan | Dua kartu membulat (radius 20 px) berdampingan | Tinggi minimal 72 px | Kiri "Pilihan kamu", kanan "Tebakan {nama}", ikon hati di tengah saat match |
| Bingkai kanvas | Persegi membulat (radius 20 px) | Selebar layar dikurangi 32 px | Latar `cream`, garis tepi 1,5 px `pink-200` |
| Tombol warna | Lingkaran | 40 px dalam area sentuh 48 px | Warna terpilih bercincin 3 px `pink-500` |
| Tombol kuas | Lingkaran berisi titik tipis atau tebal | 48 × 48 px | Latar `pink-100`, terpilih bergaris tepi `pink-500` |
| Tombol reaksi | Pil | Tinggi 44 px | Tiga pil sejajar, terpilih berlatar `pink-200` |
| HUD arcade | Pil tembus pandang di atas kanvas | Tinggi 32 px | Latar `cream` opasitas 85%, teks `plum-900` |

Tata letak opsi: empat kartu jawaban disusun satu kolom. Susunan dua kolom dipakai bila semua opsi berisi paling banyak 12 karakter atau soal memakai gambar.

Keadaan kartu jawaban:

| Keadaan | Tampilan |
|---|---|
| Bawaan | Latar `cream`, garis tepi 1,5 px `pink-200` |
| Ditekan | Skala 0,97 selama 150 ms |
| Terpilih | Garis tepi 3 px `pink-500`, latar `pink-200`, ikon centang `plum-900`, kartu lain meredup |
| Benar | Garis tepi 3 px `success`, latar mint terang, ikon centang, teks "Yes, bener!" |
| Belum tepat | Latar `pink-50`, garis tepi putus-putus, teks `plum-600`, ikon silang kecil |
| Nonaktif | Opasitas 50%, tanpa bayangan, tidak menerima sentuhan |

Aturan bersama:

- Setiap tombol memiliki keadaan bawaan, ditekan, fokus, memuat, dan nonaktif.
- Setiap tombol memiliki `accessibilityRole`, `accessibilityLabel`, dan `accessibilityState`, sehingga pembaca layar menyebut nama dan keadaannya.
- Tombol yang sedang memuat menampilkan tiga titik beranimasi dan menolak tekanan kedua.
- Satu layar memuat paling banyak satu tombol utama. Aksi lain memakai tombol sekunder atau tombol teks.
- Label tombol berupa kata kerja, paling banyak 3 kata.
- Tombol aksi utama berada di sepertiga bawah layar agar terjangkau ibu jari.

### 10.6 Gaya Imut dan Maskot

Pemilik proyek memberi dua tangkapan layar konsep aplikasi belajar anak bermaskot jerapah sebagai acuan suasana. Bila berkasnya tersedia di `docs/design-reference/`, lihat sebelum merancang layar. Acuan itu karya pihak lain. Ambil suasananya saja. Maskot, nama, ilustrasi, dan susunan layarnya tidak ditiru.

Ciri gaya yang diambil dari acuan:

| Ciri pada acuan | Penerapan pada Kuvka |
|---|---|
| Layar pembuka berwarna pekat dengan lingkaran besar bernada lebih gelap | Layar hero berlatar `pink-200` dengan 2 atau 3 blob bernada sedikit lebih pekat, serta judul `plum-900` |
| Maskot besar yang menyapa di layar pembuka | Maskot Kuvi mengisi separuh bawah layar login |
| Judul dengan huruf gemuk dan membulat | Fon display untuk nama gim, judul layar, dan skor |
| Kartu krem beradius besar di atas latar hangat | Kartu `cream` beradius 24 px di atas `pink-50` |
| Sepasang tombol pil, satu putih dan satu berwarna | Tombol sekunder putih dan tombol utama `pink-400` berdampingan |
| Satu warna aksen kontras untuk butir aktif | `periwinkle-300` untuk skor, cip BOT, dan kartu ajakan |
| Bentuk geometris bermata sebagai ikon | Shape buddies sebagai ikon mode dan kategori |
| Gelembung ucapan berisi tiga titik | Gelembung ucapan maskot untuk status menunggu |
| Kotak statistik tiga kolom pada profil | Ringkasan pemain: Match, Win, dan gambar tersimpan |
| Kepala layar sederhana | Tombol kembali di kiri, judul di tengah, menu di kanan |
| Daun dan bunga di tepi bawah | Dekorasi `mint-300` dan `butter-300` di tepi layar hero |

Maskot Kuvi:

- Kuvi adalah kucing gemuk berwarna `pink-300` dengan kepala lebih terang, telinga dalam dan pipi `pink-500`, mata besar `plum-900` berkilau dua titik putih, kumis, ekor melengkung, dan pita `butter-300` di telinga. Rancangannya asli milik Kuvka.
- Kavi adalah pasangan Kuvi berwarna `periwinkle-300` dengan hati kecil di perut. Kavi hanya muncul bersama Kuvi pada mode berpasangan.
- Kesan hidup berasal dari mata berkilau, alis, mulut terbuka, dan gerak tangan. Setiap pose mengubah keempat unsur itu.
- Kuvi digambar dari bentuk dasar (lingkaran, elips, persegi membulat) dengan warna datar, tanpa garis tepi dan tanpa gradien.
- Tersedia 5 pose: menyapa (login), senang (benar, match, menang), berpikir (memuat, menunggu pemain), kaget lembut (belum tepat, galat), dan tidur (luring, galeri kosong).
- Setiap pose berupa komponen `react-native-svg` di `src/components/Mascot/` dengan paling banyak 30 elemen. Maskot tidak memerlukan berkas gambar dari luar.
- Kuvi tidak pernah mengejek. Pada jawaban salah, Kuvi tampil kaget lembut dengan teks penyemangat.
- Satu layar menampilkan paling banyak satu Kuvi, atau sepasang Kuvi dan Kavi.
- Di atas latar hero, maskot berdiri di depan lingkaran `pink-50` agar tidak menyatu dengan latar.

Shape buddies:

- Shape buddy adalah bentuk geometris sederhana bermata dua titik dan bermulut kecil.
- Pemetaan tetap: Speed Battle lingkaran `butter-300`, Survival persegi membulat `mint-300`, Tag Team kapsul `periwinkle-300`, Know Your Partner kelopak empat `lavender-200`, Heart to Heart hati `pink-400`, This or That belah ketupat `pink-300`, Doodle Date persegi miring `butter-300`, Arcade Rush segitiga membulat `periwinkle-300`.
- Bot memakai avatar kotak membulat `periwinkle-300` berantena.
- Setiap mode dan kategori memiliki satu shape buddy dengan warna palet yang tetap, sehingga pemain mengenalinya tanpa membaca.
- Shape buddy berupa komponen `react-native-svg` dengan paling banyak 8 elemen.

Aturan ilustrasi dan gerak:

- Semua ilustrasi memakai warna datar dari token bagian 10.2. Gradien, tekstur, dan bayangan pada ilustrasi dilarang.
- Blob latar dibuat dengan `View` ber-`borderRadius`, tanpa berkas gambar.
- Bilah waktu dan bilah progres boleh bermotif garis miring statis. Motifnya tidak dianimasikan.
- Gerak maskot terbatas pada kedipan mata dan ayunan kecil melalui `transform`, dengan jeda minimal 3 detik. Lite Mode menampilkan maskot diam.
- Layar soal tidak memuat maskot dan dekorasi agar perhatian tertuju pada soal dan opsi.
- Layar hero hanya dipakai pada login, hitung mundur, dan hasil akhir. Layar lain memakai latar `pink-50`.

Bila arahan skill desain mengarah ke gaya minimalis mewah, gaya pada bagian ini yang berlaku.

### 10.7 Profil dan Pengaturan Aplikasi

Layar Profil:

- Menampilkan avatar inisial, nama tampilan, bulan mulai bermain, dan tombol "Edit Profil".
- Ringkasan tiga angka: Match, Win, dan Kekompakan (rata-rata persentase pada mode pasangan).
- Kartu "Paling sering main bareng" berisi satu nama pasangan dan jumlah Match bersama.
- Tiga mode yang paling sering dimainkan beserta jumlahnya.
- Tautan ke Gallery, riwayat main, dan Pengaturan, serta tombol "Keluar".
- Semua angka dihitung dari `room_players` melalui agregasi dalam satu RPC `get_profile_summary`. Profil pemain lain tidak dapat dibuka.

Edit Profil:

- Nama tampilan berisi 1 sampai 20 karakter, dengan penghitung karakter yang terlihat.
- Warna avatar dipilih dari enam warna palet dan disimpan pada `profiles.avatar_color`.
- Tombol "Simpan" nonaktif selama masukan tidak sah.

Layar Pengaturan:

| Setting | Pilihan | Bawaan | Penyimpanan |
|---|---|---|---|
| Lite Mode | Auto, On, Off | Auto | AsyncStorage pada perangkat |
| Maskot bergerak | On, Off | On | AsyncStorage pada perangkat |
| Getar pas Locked in! | On, Off | Off | AsyncStorage pada perangkat |
| Tanya dulu sebelum Clear | On, Off | On | AsyncStorage pada perangkat |

- Pengaturan di atas bersifat per perangkat, sehingga tidak memerlukan kolom basis data. Nilainya dimuat satu kali saat aplikasi dibuka dan disediakan lewat Context.
- Lite Mode "Auto" mengikuti deteksi pada bagian 19.4. "On" dan "Off" menimpa hasil deteksi.
- Getar memakai `expo-haptics` dengan getaran ringan.
- Bagian "Akun dan data" berisi "Keluar", "Hapus semua gambar di Gallery", dan "Hapus akun". Dua aksi terakhir memakai dialog konfirmasi dan bersifat permanen.
- Hapus akun berjalan lewat Edge Function `delete-account`: menghapus akun, profil, dan semua gambar miliknya, lalu mengosongkan namanya pada riwayat pemain lain menjadi "Pemain".

### 10.8 Negative Case

Setiap keadaan gagal memiliki layar atau komponen sendiri. Tidak ada keadaan yang hanya menampilkan pesan teknis.

| Keadaan | Tampilan | Teks utama | Aksi |
|---|---|---|---|
| Aplikasi baru dibuka atau server lambat menjawab | Layar hero, Kuvi berpikir, bilah memuat | "Lagi nyiapin game kamu…" | Menunggu otomatis |
| Login batal atau gagal | Layar hero, Kuvi kaget lembut | "Login-nya belum berhasil" | "Coba Masuk Lagi" |
| Luring | Kuvi tidur | "Kamu lagi offline" | "Coba Lagi", pulih otomatis saat daring |
| Koneksi putus saat main | Spanduk di atas, isi layar meredup dan nonaktif | "Koneksi terputus. Reconnecting…" | "Keluar dari Room" |
| Kode room salah | Kolom bergaris tepi `danger`, pesan di bawah kolom | "Room nggak ketemu, cek lagi kodenya" | Perbaiki kode |
| Room penuh, dikunci, sudah mulai, atau pemain di-kick | Pesan di tempat yang sama | "Room-nya udah penuh", "Room-nya lagi dikunci", "Game-nya udah mulai", "Kamu di-kick dari Room" | Kembali ke beranda |
| Terlalu sering mencoba | Pesan di tempat yang sama | "Pelan-pelan ya" | Menunggu 1 menit |
| Syarat mulai belum terpenuhi | Daftar periksa di lobi, tombol "Mulai Game" nonaktif | "Belum bisa mulai nih" | Penuhi tiap butir |
| Bot dikeluarkan karena ganti mode | Spanduk di lobi yang dapat ditutup | "Bot nggak bisa ikut di mode ini" | Tutup spanduk |
| Waktu habis tanpa jawaban | Spanduk `butter-300`, jawaban benar ditandai | "Time's Up!" | Lanjut otomatis |
| Pasangan atau lawan terputus | Kuvi berpikir, hitung mundur 30 detik | "{nama} lagi away" | "Keluar dari Room" |
| Gallery atau riwayat kosong | Kuvi tidur, bingkai kosong | "Belum ada gambar" | "Buat Room" |
| Aksi permanen | Bottom sheet konfirmasi | "Hapus gambar ini?" | "Nggak Jadi" (utama), "Ya, Hapus" |
| Nama tampilan tidak sah | Kolom bergaris tepi `danger`, penghitung karakter | "Nama maksimal 20 karakter ya" | Tombol "Simpan" nonaktif |
| Galat server atau galat tak terduga | Kuvi kaget lembut lewat Error Boundary | "Ups, ada yang salah" | "Coba Lagi", "Balik ke Home" |
| Gambar soal gagal dimuat | Kotak `pink-100` polos | Tanpa teks | Soal tetap dapat dijawab |

Aturan negative case:

- Pesan menyebut apa yang terjadi dan langkah berikutnya, tanpa menyalahkan pemain.
- Kode galat berbahasa Inggris seperti `SERVER_ERROR` boleh tampil kecil di bawah layar galat penuh untuk keperluan laporan.
- Aksi yang aman menjadi tombol utama pada dialog konfirmasi. Aksi permanen memakai tombol putih bergaris tepi `danger`.
- Pesan yang muncul tanpa interaksi pemain memakai `role="status"` atau `role="alert"`.
- Layar galat penuh memuat satu Kuvi. Galat di dalam ronde tidak memuat maskot.
- Semua teks negative case berada di `copy.ts` seperti teks lain.

### 10.9 Tata Letak Soal Panjang

Aturan ini berlaku untuk soal Study Case pada semua mode. Tujuannya agar teks panjang tetap terbaca dalam sekali pandang pada layar 360 dp.

Susunan layar:

- Bilah atas, pengatur waktu, dan bilah bawah tetap di tempat. Area di antaranya dapat digulir bila isinya melebihi tinggi layar.
- Kartu soal memuat tiga lapis: cip kategori dan cip "Study Case", kotak cerita situasi, lalu pertanyaan.
- Opsi selalu satu kolom. Susunan dua kolom tidak dipakai pada Study Case.
- Maskot, ilustrasi, dan dekorasi tidak tampil di layar ini.

Tipografi:

| Unsur | Gaya |
|---|---|
| Cerita situasi | Fon teks 14 px, bobot 500, tinggi baris 1,45, rata kiri, di dalam kotak `pink-100` beradius 16 px |
| Pertanyaan | Fon teks 17 px, bobot 700, tinggi baris 1,3, rata kiri. Fon display tidak dipakai agar hemat ruang |
| Opsi | Fon teks 14 px, bobot 700, tinggi baris 1,35, rata kiri, paling banyak 3 baris |
| Lencana huruf opsi | Lingkaran 32 px, sejajar dengan baris pertama teks |

Kartu jawaban:

- Tinggi kartu mengikuti isi, dengan tinggi minimal 64 px dan padding 12 px.
- Ikon centang berada di kanan atas kartu dan sejajar dengan baris pertama.
- Keadaan kartu sama dengan bagian 10.5: bawaan, terpilih, benar, belum tepat, dan nonaktif.
- Pada Tag Team dan Heart to Heart, pilihan dikunci dengan tombol "Kunci Jawaban" agar ketukan tak sengaja pada teks panjang dapat diperbaiki. Pada Speed Battle dan Survival, ketukan pertama langsung mengunci jawaban.

Waktu baca:

- Spanduk `periwinkle-300` bertuliskan "Baca dulu ya" tampil di atas kartu soal beserta hitung mundur melingkar.
- Opsi tampil dengan opasitas 50% dan tidak menerima sentuhan.
- Bilah waktu ronde disembunyikan sampai waktu baca selesai, lalu muncul dalam keadaan penuh.

Hasil ronde dengan jawaban panjang:

- Kartu perbandingan disusun bertumpuk, satu kartu selebar layar per jawaban. Susunan berdampingan hanya untuk jawaban Quick.
- Teks soal diringkas menjadi satu baris yang dapat dibuka untuk melihat cerita lengkapnya.
- Durasi layar hasil ronde menjadi 8 detik, dan tombol "Tahan dulu" tersedia pada mode pasangan.

This or That dan Doodle Date:

- Kartu This or That memuat judul pendek berfon display 22 px dan penjelasan paling banyak 3 baris. Ilustrasi latar tidak dipakai, dan tinggi minimal kartu 150 px.
- Tema adegan Doodle Date tampil sebagai kartu yang dapat dilipat di atas kanvas, sehingga ukuran kanvas tidak mengecil.

Aksesibilitas:

- Kartu soal dibaca pembaca layar dengan urutan: cerita situasi, pertanyaan, lalu opsi.
- Saat skala fon sistem 1,3 kali, area tengah bergulir dan tidak ada teks yang terpotong atau diperkecil.
- Indikator "Geser buat lihat semua" tampil di tepi bawah area gulir bila masih ada opsi di luar layar.

## 11. Pengujian

- Metode tunggal: TDD dengan siklus red, green, refactor.
- Alat: Jest dan React Native Testing Library.
- Lingkup tunggal: unit test untuk modul `@game`, service, store, hook, dan komponen.
- Modul `@game` diuji tanpa mock karena murni. Service diuji dengan klien Supabase tiruan. Komponen diuji per keadaan: bawaan, terpilih, benar, belum tepat, nonaktif, dan memuat.
- Unit test berjalan tanpa jaringan, tanpa Supabase, dan tanpa perangkat.
- Berkas uji berada di samping berkas yang diuji dengan akhiran `.test.ts` atau `.test.tsx`.
- Nama uji berupa kalimat bahasa Inggris yang menyebut perilaku, contoh `rejects a guess before the own answer`.
- Integration test, end-to-end test (Detox, Appium), uji konkurensi, uji beban, uji manual, dan pengujian ulang berulang tidak dikerjakan.
- Jalankan berkas uji terkait satu kali setelah kode lulus, lalu seluruh suite satu kali sebelum commit.

Konsekuensi: fungsi SQL, policy RLS, Edge Function, dan alur Realtime tidak tercakup uji otomatis. Karena itu fungsi SQL dibuat tipis, semua perhitungan diletakkan di `@game` yang teruji, dan advisor keamanan Supabase dijalankan setelah setiap migrasi.

## 12. Deployment Gratis

| Komponen | Layanan | Batas paket gratis yang perlu diperhatikan |
|---|---|---|
| Basis data, autentikasi, Realtime, Edge Functions | Supabase Free | Proyek dijeda setelah sekitar 1 minggu tanpa aktivitas. Kapasitas basis data, jumlah koneksi dan pesan Realtime, serta pemanggilan Edge Function terbatas |
| Gambar konten | Cloudflare R2 paket gratis | Kapasitas penyimpanan dan jumlah operasi per bulan terbatas. Egress tidak dikenai biaya |
| Build aplikasi | EAS Build paket gratis atau build lokal | Jumlah build per bulan terbatas dan antreannya lebih lama |
| Distribusi | Berkas APK yang dibagikan langsung kepada penguji | Tanpa biaya |

Angka batas dapat berubah. Pemilik proyek memeriksanya di dasbor masing-masing layanan.

Hal yang tidak gratis:

- Rilis ke Google Play memerlukan biaya pendaftaran satu kali.
- Rilis ke App Store dan pemasangan jangka panjang di iPhone memerlukan keanggotaan pengembang Apple berbayar.

Selama berstatus eksperimen, Kuvka dibagikan sebagai APK Android. Build iOS dikerjakan setelah pemilik proyek memutuskan membayar keanggotaan tersebut.

Aturan deployment:

- Pilih region Supabase terdekat dengan pemain (Singapore).
- Migrasi dan Edge Function diterapkan ke `kuvka-prod` lewat MCP Supabase setelah lulus di `kuvka-dev`.
- Profil build di `eas.json`: `development` (development build), `preview` (APK untuk penguji), dan `production`.
- Versi aplikasi dinaikkan setiap kali APK baru dibagikan.

Variabel lingkungan aplikasi:

| Nama | Isi |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | URL proyek Supabase |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Kunci publishable |
| `EXPO_PUBLIC_ASSET_BASE_URL` | Alamat dasar bucket R2 |
| `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Client ID Google untuk login |

Variabel berawalan `EXPO_PUBLIC_` ikut terbaca di dalam paket aplikasi, sehingga hanya boleh berisi nilai publik. Rahasia tidak masuk ke repositori. Berkas `.env.example` memuat nama variabel tanpa nilai.

## 13. Keamanan

- RLS aktif pada semua tabel, dan klien tidak memiliki hak tulis langsung ke tabel gim (bagian 7.5).
- Setiap fungsi `security definer` menetapkan `search_path` kosong dan memeriksa `auth.uid()` sebelum bekerja.
- Query memakai parameter. SQL dinamis yang merangkai masukan pemain dilarang.
- Masukan divalidasi di aplikasi dan diperiksa lagi di server: kode room, nama tampilan, Room Settings, data goresan, dan skor arcade.
- Server memeriksa keanggotaan room pada setiap panggilan dan hak host pada aksi `configure`, `start`, `kick_player`, `add_bot`, dan `remove_bot`.
- Batas laju: 10 percobaan `join_room` per menit per pemain, dicatat di basis data. Pelanggar menerima kode `RATE_LIMITED`.
- Kunci `service_role` dan kunci akses R2 tidak pernah berada di aplikasi atau repositori.
- Sesi login disimpan terenkripsi di perangkat (bagian 7.6).
- Semua komunikasi memakai HTTPS dan WSS.
- Tautan undangan divalidasi sebelum dipakai. Parameter lain pada tautan diabaikan.
- Nama tampilan dibatasi 20 karakter dan ditampilkan sebagai teks biasa lewat komponen `Text`.
- Log tidak memuat token, ID token Google, atau alamat surel.

## 14. Perintah

```bash
npm install                                   # Memasang dependensi
npx expo start --dev-client                   # Menjalankan server pengembangan
npx expo run:android                          # Membuat dan memasang development build lokal
npm run lint                                  # Menjalankan ESLint dan pemeriksaan Prettier
npm run typecheck                             # Menjalankan tsc tanpa emit
npm test                                      # Menjalankan unit test
npm run optimize-assets                       # Mengolah gambar dari assets_raw ke assets_out
eas build --platform android --profile preview  # Membuat APK untuk penguji
```

Migrasi, deploy Edge Function, pembuatan tipe, log, dan advisor dikerjakan lewat MCP Supabase, tidak lewat perintah terminal.

## 15. Urutan Pengerjaan

1. Kerangka proyek Expo, TypeScript strict, alias impor, ESLint, Prettier, Jest, Husky.
2. `theme`, `copy`, dan komponen dasar bagian 10.5 beserta maskot dan shape buddies.
3. Migrasi skema, RLS, dan data awal soal sesuai bagian 4.12 dan 7.10.
4. Autentikasi Google, profil, dan navigasi.
5. Modul `@game`: `modeRules`, `validateSettings`, penilaian, dan simulasi bot.
6. Room: RPC lobi, Room Settings, channel Realtime, dan heartbeat.
7. Edge Function `game-engine` dan mode Speed Battle dari awal sampai hasil akhir.
8. Bot.
9. Mode Survival dan Tag Team.
10. Mode Know Your Partner, Heart to Heart, dan This or That.
11. Mode Doodle Date beserta Gallery.
12. Mode Arcade Rush dengan gim Heart Catch.
13. Profil, pengaturan aplikasi, dan seluruh negative case bagian 10.8.
14. Aksesibilitas, Lite Mode, dan penyempurnaan visual.
15. Build APK dan penerapan ke `kuvka-prod`.

Selesaikan satu tahap beserta unit test-nya sebelum memulai tahap berikutnya. Rincian per butir kerja ada di `TASK.md` (bagian 2.1), dan setiap butir yang selesai wajib dicentang di sana.

## 16. Definisi Selesai

- Unit test ditulis lebih dahulu dan lulus bersama `npm run lint` serta `npm run typecheck`.
- Setiap fungsi, komponen, hook, dan fungsi SQL baru memiliki satu komentar sesuai bagian 9.4.
- Tidak ada N+1, kode mati, impor tak terpakai, gaya inline, tipe `any`, atau `console.log`.
- Operasi atas state bersama mengikuti bagian 8.
- Kejadian langsung berjalan lewat WebSocket (bagian 7.7). Daftar yang dapat tumbuh diambil per halaman dari backend dengan kursor (bagian 9.9).
- Teks antarmuka baru berasal dari `copy.ts` dan mengikuti bagian 5.
- Nama berkas, identifier, dan isi berkas berbahasa Inggris, sedangkan komentar berbahasa Indonesia (bagian 9.7).
- Tampilan baru memakai token bagian 10.2 dan dikerjakan dengan kedua skill desain.
- Setiap perubahan skema memiliki berkas migrasi, tabel baru mengaktifkan RLS, dan advisor Supabase tidak menyisakan temuan.
- Tidak ada web request selama pengerjaan.
- Teks baru sudah melewati `/bahasa-inti`, `/humanizer-id`, dan `/stop-slop` sesuai bagian 2.
- Aset baru tercatat di `ASSETS.md` dan memenuhi batas ukuran bagian 18.3.
- Unit test anggaran performa (bagian 19.6) lulus.
- `TASK.md` sudah diperbarui sesuai bagian 2.1: butir yang selesai dicentang `- [x]`, temuan baru dicatat, dan tabel ringkasan benar.

## 17. Cara Kerja Claude

- Buka `TASK.md` lebih dahulu. Kerjakan butir yang tersedia, tandai `- [~]` saat mulai dan `- [x]` saat selesai (bagian 2.1).
- Baca berkas terkait sebelum mengubah kode. Ikuti pola yang sudah ada.
- Sampaikan rencana singkat untuk perubahan yang menyentuh lebih dari 3 berkas.
- Buat perubahan sekecil mungkin. Jangan merapikan kode di luar lingkup tugas.
- Tanyakan dahulu sebelum menambah dependensi, mengubah model data, mengubah policy RLS, atau mengubah event Realtime.
- Tulis pesan commit dengan format Conventional Commits, contoh: `feat(rooms): add atomic join service`.
- Laporkan asumsi, risiko, dan bagian yang belum teruji pada akhir setiap tugas, beserta ID butir `TASK.md` yang selesai, terblokir, dan baru ditambahkan.

## 18. Aset

### 18.1 Status Eksperimen

Kuvka berstatus eksperimen pribadi. Pemilik proyek mengizinkan pemakaian aset hasil pencarian Google, termasuk aset berhak cipta, sebagai placeholder selama status ini berlaku.

- Aplikasi tidak dirilis ke Google Play atau App Store selama status ini berlaku.
- Berkas APK hanya dibagikan kepada penguji yang dikenal pemilik proyek.
- Sebelum rilis publik, semua aset berstatus `placeholder` diganti dengan aset buatan sendiri atau berlisensi bebas.
- Logo merek, karakter berlisensi, dan foto orang sungguhan tidak dipakai walaupun dalam status eksperimen.

### 18.2 Alur Pengadaan

Claude tidak mengunduh aset dan tidak memiliki akses ke Cloudflare R2. Pembagian tugasnya sebagai berikut.

1. Claude menulis kebutuhan aset pada tabel "Needed" di `ASSETS.md`: nama berkas, ukuran piksel, format, dan deskripsi isi gambar.
2. Claude memasang placeholder buatan kode (bentuk `View` atau SVG berwarna palet) agar layar tetap berfungsi.
3. Pemilik proyek mencari aset di Google, mengunduhnya secara manual, lalu menaruhnya di `assets_raw/` dengan struktur folder bucket.
4. Claude menjalankan `npm run optimize-assets` untuk mengubah ukuran dan format, lalu menyimpan hasilnya ke `assets_out/`.
5. Pemilik proyek mengunggah isi `assets_out/` ke bucket `kuvka-assets` lewat dasbor Cloudflare, lalu menandainya di `ASSETS.md`.
6. Claude memindahkan baris aset dari tabel "Needed" ke tabel "Installed" di `ASSETS.md`.

Kolom tabel "Installed": path di bucket, sumber (URL yang diisi pemilik proyek), status (`placeholder` atau `final`), dan ukuran berkas.

Direktori `assets_raw/` dan `assets_out/` masuk ke `.gitignore`. Gambar konten tidak masuk ke repositori. Fon, ikon aplikasi, dan layar pembuka mengikuti alur yang sama, tetapi hasilnya disimpan di `assets/` dan ikut dalam paket aplikasi.

### 18.3 Struktur dan Batas Ukuran

| Jenis | Lokasi | Format | Dimensi maksimum | Ukuran maksimum |
|---|---|---|---|---|
| Bendera | Bucket R2: `flags/{kode_iso}.svg` | SVG teroptimasi, atau WebP bila SVG tidak tersedia | 320 × 240 px | 10 KB |
| Gambar soal | Bucket R2: `questions/{slug}.webp` | WebP kualitas 75 | 640 × 480 px | 40 KB |
| Ilustrasi layar | Bucket R2: `illustrations/{nama}.webp` | WebP kualitas 80 | 720 × 720 px | 50 KB |
| Ikon antarmuka | `src/components/Icon/` | Komponen `react-native-svg` | 24 × 24 dp per ikon | Tanpa berkas gambar |
| Ikon aplikasi dan layar pembuka | `assets/icon.png`, `assets/adaptive-icon.png`, `assets/splash.png` | PNG | Sesuai ketentuan Expo | 200 KB per berkas |
| Fon | `assets/fonts/*.ttf` | Plus Jakarta Sans bobot 500 dan 700, Lilita One bobot 400 | Tiga berkas | 150 KB per berkas |

- Nama berkas memakai huruf kecil dan tanda hubung.
- Metadata EXIF dibuang saat pengolahan.
- Berkas yang melampaui batas ditolak oleh `optimize-assets` dengan pesan yang menyebut nama berkas dan ukurannya.
- Efek suara dan video tidak dipakai.

## 19. Performa pada Ponsel Murah

### 19.1 Perangkat Acuan

Kuvka harus berjalan lancar pada ponsel Android kelas pemula: RAM 2 GB, prosesor 4 inti, layar 720p, Android 8 atau lebih baru, dan jaringan 3G cepat atau 4G lemah. Setiap keputusan teknis diukur terhadap perangkat ini.

### 19.2 Anggaran

| Butir | Batas |
|---|---|
| Ukuran unduhan APK per arsitektur | 40 MB |
| Waktu dari ketukan ikon sampai layar pertama | 3 detik pada perangkat acuan |
| Frame per detik saat bermain | 60, atau 30 pada Lite Mode |
| Komponen yang dirender per layar | 150 |
| Payload `round.started` | 1 KB pada Quick, 2 KB pada Study Case |
| Data goresan satu gambar | 24 KB |
| Query per RPC | 4 |
| Kiriman Realtime per klien | 1 per 2 detik selama ronde arcade, selain itu hanya saat ada aksi |
| Benda aktif pada Heart Catch | 24 |
| Partikel confetti | 24 |
| SVG per layar (maskot, shape buddies, ikon) | 12 komponen |
| Baris per panggilan halaman | 50 paling banyak |
| Koneksi WebSocket per klien | 1 |

### 19.3 Render dan Animasi

- Hermes diaktifkan.
- Animasi berjalan di UI thread lewat Reanimated dan hanya mengubah `transform` dan `opacity`. Lebar, tinggi, posisi, dan bayangan tidak dianimasikan.
- Efek blur, gradien beranimasi, dan `elevation` berlapis dilarang. Bayangan bawah tombol dibuat dari satu `View` berwarna di belakang tombol.
- Bilah waktu berjalan dengan satu animasi `scaleX` sepanjang durasi ronde. JavaScript tidak memperbarui bilah setiap frame.
- Angka sisa waktu diperbarui satu kali per detik.
- State yang berubah cepat (posisi jari, skor arcade sementara) disimpan pada shared value atau ref, tidak pada state React.
- Komponen berlangganan ke bagian store yang dibutuhkannya saja, sehingga perubahan skor tidak merender ulang seluruh layar.
- Kartu jawaban berpindah ke keadaan Terpilih seketika saat disentuh, sebelum balasan server tiba.
- Daftar memakai `FlatList` dengan `initialNumToRender` 4 dan `windowSize` 5.

### 19.4 Lite Mode

Aplikasi mengaktifkan Lite Mode secara otomatis bila salah satu kondisi berikut terpenuhi: memori perangkat 3 GB atau kurang, tahun kelas perangkat 2018 atau lebih lama, atau pengaturan kurangi gerak pada sistem aktif. Data itu dibaca dari `expo-device` dan `AccessibilityInfo`.

- Lite Mode mematikan confetti, pantulan kartu, gerak maskot, dan transisi antarlayar.
- Lite Mode mengganti ilustrasi layar dengan bentuk `View`.
- Lite Mode membatasi kanvas pada 30 frame per detik.
- Aturan gim, skor, dan tata letak tidak berubah.
- Deteksi berjalan satu kali saat aplikasi dibuka. Hasilnya disediakan lewat `ThemeProvider`, dan dapat ditimpa pemain di Pengaturan (bagian 10.7).

### 19.5 Jaringan dan Pemuatan

- Fon dimuat saat layar pembuka tampil. Layar pertama muncul setelah fon siap.
- Gambar dari R2 dimuat dengan `expo-image` memakai cache disk dan ukuran tampilan yang ditetapkan.
- `round.closed` membawa alamat gambar soal berikutnya agar aplikasi memuatnya selama layar hasil ronde tampil.
- Satu layar memuat paling banyak satu ilustrasi dari R2.
- Layar Doodle Date, Arcade Rush, dan Gallery dimuat malas, sehingga Skia baru bekerja saat dibutuhkan.
- Satu room memakai satu channel Realtime, ditambah satu channel pasangan pada Heart to Heart. Semua channel berbagi satu koneksi WebSocket (bagian 7.7). Polling tidak dipakai.
- Daftar berhalaman memuat halaman pertama saat layar dibuka dan halaman berikutnya hanya saat digulir (bagian 9.9).
- Event hanya membawa data yang berubah. Snapshot penuh `room.state` dikirim saat lobi berubah dan diambil ulang sesuai bagian 7.7.
- Penyambungan ulang memakai jeda 1, 2, 4, lalu 8 detik.
- Saat aplikasi masuk latar belakang, heartbeat berhenti. Saat kembali, aplikasi mengambil snapshot lebih dahulu.

### 19.6 Penjagaan Anggaran

Pemeriksaan performa memakai unit test agar selaras dengan bagian 11.

- `roundPayload.test.ts` memastikan payload `round.started` tidak melampaui 1 KB pada Quick dan 2 KB pada Study Case untuk soal dan opsi terpanjang.
- `strokeValidator.test.ts` menguji setiap batas data goresan pada bagian 4.14.
- `botSimulator.test.ts` menguji simulasi bot dan batas `ARCADE_MAX_SCORE_PER_SECOND` dengan seed tetap.
- Unit test `optimizeAssets` memastikan berkas yang melampaui batas bagian 18.3 ditolak.
- Aturan ESLint menolak gaya inline dan `console.log`.

Ukuran APK, waktu buka, jumlah frame per detik, dan kelancaran pada perangkat nyata tidak tercakup unit test. Pemilik proyek memeriksanya sendiri pada ponsel acuan.

### 19.7 Kanvas

Aturan ini berlaku untuk Doodle Date, Arcade Rush, dan Gallery. Ketiganya memakai Skia.

Aturan bersama:

- Mesin fisika dan pustaka gim tidak dipakai.
- Kanvas mengisi lebar layar dan menghitung skalanya satu kali dari ukuran tata letak.
- Pengendali sentuh dan perulangan frame dilepas saat layar ditinggalkan.
- Perulangan frame tidak memanggil setter state React.

Doodle Date:

- Goresan yang sedang digambar disimpan sebagai satu path pada shared value. Titik baru ditambahkan ke path itu tanpa membuat ulang goresan lama.
- Goresan yang sudah selesai digabung ke satu gambar latar, sehingga jumlah path yang digambar per frame tetap kecil.
- Goresan selama menggambar tidak dikirim ke server. Satu RPC `submit_drawing` dikirim pada akhir ronde.
- Fungsi `buildStrokePaths(strokes, size)` dipakai bersama oleh layar hasil ronde dan Gallery.
- Tombol "Simpan Gambar" membuat snapshot kanvas, lalu menyimpannya ke galeri ponsel setelah pemain memberi izin.

Arcade Rush:

- Logika berjalan dengan langkah tetap 1/60 detik memakai akumulator. Selisih waktu antarframe dibatasi 100 ms agar benda tidak melompat setelah jeda.
- Resolusi logika arena 360 × 540 satuan. Penskalaan ke ukuran layar dilakukan satu kali melalui transformasi kanvas.
- Benda memakai object pool berukuran tetap 24. Perulangan gim tidak membuat objek atau array baru.
- Deteksi tangkapan memakai perbandingan kotak pembatas terhadap keranjang: O(n) untuk n benda aktif.
- Skor pada HUD diperbarui paling sering 4 kali per detik.
- Sisa waktu dihitung dari `deadline_ms` server. Aplikasi yang masuk latar belakang tidak menghentikan ronde.
- Generator `mulberry32`, tabel nilai benda, dan aturan combo berada pada modul `heartCatchRules.ts` di `@game`, sehingga dapat diuji dan dipakai server untuk menghitung batas skor.

Penjagaan dengan unit test: `heartCatchRules.test.ts` menguji urutan benda dari seed tetap, nilai benda, dan aturan combo. Perulangan frame dan penggambaran Skia tidak tercakup unit test. Pemilik proyek memeriksanya pada ponsel acuan.

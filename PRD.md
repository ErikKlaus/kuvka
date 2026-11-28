# PRD: Kuvka

| Butir | Isi |
|---|---|
| Produk | Kuvka, gim kuis multipemain untuk pasangan dan teman |
| Versi dokumen | 1.2 |
| Tanggal | 17 November 2026 |
| Pemilik produk | Rik |
| Status | Eksperimen pribadi, belum dirilis ke toko aplikasi |
| Dokumen pendamping | `CLAUDE.md` (aturan teknis dan desain), `TASK.md` (daftar kerja per butir), kanvas "Kuvka Mobile UI/UX v2" (51 layar), `ASSETS.md` (daftar aset) |

## 0. Cara Membaca Dokumen Ini

PRD ini menjawab **apa** yang dibangun dan **mengapa**. `CLAUDE.md` menjawab **bagaimana** membangunnya. Kanvas desain menunjukkan **seperti apa** tampilannya.

Urutan kewenangan bila ketiganya berbeda:

1. `CLAUDE.md` berlaku untuk aturan teknis, standar kode, dan token desain.
2. PRD ini berlaku untuk lingkup, prioritas, dan kriteria penerimaan.
3. Kanvas berlaku untuk tata letak dan isi layar.

Bila sebuah perbedaan tidak terjawab oleh urutan itu, Claude berhenti dan bertanya kepada pemilik produk. Daftar perbedaan yang sudah diketahui ada di bagian 15.

Setiap kebutuhan memiliki ID (contoh `FR-ROOM-03`), prioritas, kriteria penerimaan yang dapat diperiksa, rujukan layar, dan rujukan bagian `CLAUDE.md`. Angka aturan gim tidak diulang di sini. Sumbernya tetap `CLAUDE.md` agar tidak ada dua versi.

Prioritas:

| Kode | Arti |
|---|---|
| P0 | Wajib untuk rilis pertama. Tanpa ini gim tidak dapat dimainkan |
| P1 | Wajib sebelum dibagikan ke penguji di luar pemilik produk |
| P2 | Dikerjakan setelah P0 dan P1 stabil |

## 1. Ringkasan

Kuvka adalah aplikasi ponsel tempat 2 sampai 4 orang bermain kuis singkat secara daring dalam room privat. Pemain masuk dengan akun Google, membuat room, membagikan kode, memilih mode, lalu bermain 3 sampai 5 menit. Delapan mode tersedia: adu cepat pengetahuan, bertahan dengan nyawa, estafet tim, tiga mode saling mengenal pasangan, menggambar bersama, dan satu gim arcade.

Pembeda Kuvka:

- Dirancang untuk pasangan, dengan mode yang menilai seberapa pas tebakan atas jawaban pasangan.
- Room selalu privat, tanpa obrolan teks dan tanpa lawan acak.
- Soal bergaya Study Case mengangkat situasi sehari-hari yang layak diobrolkan setelah bermain.
- Berjalan lancar pada ponsel Android kelas pemula dan seluruhnya memakai layanan gratis.

## 2. Latar Belakang dan Masalah

| Masalah | Akibat bagi pemain | Jawaban Kuvka |
|---|---|---|
| Gim kuis umum menilai pengetahuan saja | Pasangan tidak mendapat bahan obrolan tentang diri mereka | Mode Know Your Partner, Heart to Heart, dan This or That |
| Banyak gim daring mempertemukan pemain dengan orang asing | Pemain, terutama perempuan, merasa tidak aman | Room privat lewat kode, tanpa chat, tanpa matchmaking |
| Gim multipemain sering berat | Tersendat pada ponsel murah | Anggaran performa dan Lite Mode (`CLAUDE.md` bagian 19) |
| Pasangan jarak jauh sulit mencari kegiatan bersama yang singkat | Waktu bersama terasa monoton | Sesi 3 sampai 5 menit yang dapat diulang |
| Kurang pemain untuk mode tertentu | Sesi batal | Bot opsional pada mode yang mengizinkan |

## 3. Sasaran dan Non-sasaran

### 3.1 Sasaran

| ID | Sasaran | Ukuran |
|---|---|---|
| G1 | Dua orang dapat menyelesaikan satu pertandingan dari nol | Dari membuka aplikasi sampai layar hasil akhir tanpa bantuan |
| G2 | Semua mode dapat dimainkan sesuai aturan | Setiap kriteria penerimaan pada bagian 8 terpenuhi |
| G3 | Realtime terasa serentak | Semua pemain menerima soal dan hasil ronde pada saat yang sama (bagian 9.1) |
| G4 | Lancar pada perangkat acuan | Memenuhi anggaran `CLAUDE.md` bagian 19.2 |
| G5 | Aman dan privat | Tidak ada data pemain yang terbaca oleh orang di luar room-nya |
| G6 | Biaya operasi nol | Seluruh layanan berada pada paket gratis |
| G7 | Stack tetap dan realtime lewat WebSocket | Aplikasi hanya memakai React Native, Supabase, dan Cloudflare R2, dengan semua kejadian langsung lewat WebSocket (bagian 12.1) |
| G8 | Daftar data ringan | Setiap daftar yang dapat tumbuh diambil per halaman dari backend (bagian 12.2) |

### 3.2 Non-sasaran

Hal berikut sengaja tidak dibangun. Claude tidak menambahkannya tanpa permintaan pemilik produk.

- Room publik, pencarian lawan acak, daftar teman, dan obrolan teks atau suara.
- Papan peringkat global, mata uang dalam gim, pembelian, dan iklan.
- Notifikasi dorong.
- Backend atau penyimpanan gambar selain Supabase dan Cloudflare R2, kerangka UI selain React Native, serta transport realtime selain WebSocket Supabase Realtime (termasuk polling).
- Efek suara, musik, dan video.
- Versi web dan PWA.
- Gim arcade selain Heart Catch.
- Penyuntingan soal dari dalam aplikasi. Soal disunting di dasbor Supabase.
- Rilis ke Google Play dan App Store selama berstatus eksperimen.
- Bahasa antarmuka selain Indonesia santai bercampur istilah Inggris.

## 4. Pengguna Sasaran

| Persona | Ciri | Kebutuhan utama | Mode yang paling relevan |
|---|---|---|---|
| Pasangan | Usia 18 sampai 30, bermain berdua, sering jarak jauh | Kegiatan singkat yang membuat makin saling kenal | Know Your Partner, Heart to Heart, This or That, Doodle Date |
| Dua pasangan | Empat orang, bermain sebagai Team A dan Team B | Persaingan ringan antarpasangan | Speed Battle, Tag Team, Heart to Heart |
| Teman nongkrong | 2 sampai 4 orang, tidak selalu berpasangan | Adu cepat dan seru-seruan | Speed Battle, Survival, Arcade Rush |
| Pemain sendiri | Menunggu teman, ingin mencoba | Tetap dapat bermain | Speed Battle atau Survival melawan bot |

Batasan pengguna: Kuvka dirancang untuk orang dewasa. Aplikasi tidak menampilkan konten seksual dan tidak mengumpulkan data di luar yang tercantum pada layar persetujuan privasi (W2).

## 5. Metrik Keberhasilan

Angka berikut adalah target usulan untuk tahap eksperimen, belum hasil pengukuran. Pemilik produk menetapkan angka akhirnya.

| Metrik | Target usulan | Cara ukur |
|---|---|---|
| Pertandingan yang selesai sampai hasil akhir | 80% dari pertandingan yang dimulai | `rooms` berstatus `FINISHED` dibanding yang pernah `QUESTION` |
| Waktu dari membuka aplikasi sampai ronde pertama | Di bawah 90 detik untuk pemain lama | Pengamatan pada sesi uji |
| Pertandingan kedua dalam sesi yang sama | 50% room memakai "Main Lagi" | Jumlah room yang kembali ke `LOBBY` setelah `FINISHED` |
| Kelancaran pada perangkat acuan | Tidak ada tersendat yang terasa saat bermain | Pemeriksaan pemilik produk pada ponsel acuan |
| Galat yang menghentikan pertandingan | Nol pada 20 pertandingan uji berturut-turut | Catatan sesi uji |

Aplikasi tidak memakai layanan analitik pihak ketiga. Metrik dibaca dari basis data dan catatan sesi uji.

## 6. Lingkup Rilis

| Rilis | Isi | Syarat lulus |
|---|---|---|
| R1 Inti | Login, onboarding, persetujuan privasi, beranda, room, lobi, Room Settings, Speed Battle, hasil ronde, hasil akhir, negative case koneksi dan room | G1 tercapai untuk Speed Battle dengan 2 pemain |
| R2 Kuis lengkap | Bot, Survival, Tag Team, Question Style dan soal Study Case | Semua mode berkunci jawaban lulus kriteria penerimaan |
| R3 Pasangan | Know Your Partner, Heart to Heart, This or That | Privasi jawaban antarpasangan terbukti pada room 4 pemain |
| R4 Kreatif | Doodle Date, Gallery, Arcade Rush | Gambar tersimpan dan skor arcade tercatat |
| R5 Akun | Profil, edit profil, pengaturan aplikasi, riwayat main, hapus akun | Semua layar P dan W6 sampai W9 berfungsi |
| R6 Penyempurnaan | Lite Mode, aksesibilitas, seluruh negative case, build APK ke `kuvka-prod` | Anggaran performa terpenuhi pada perangkat acuan |

Urutan ini sejalan dengan `CLAUDE.md` bagian 15. Satu rilis selesai beserta unit test-nya sebelum rilis berikutnya dimulai.

## 7. Alur Pengguna Utama

Kode layar merujuk ke kanvas "Kuvka Mobile UI/UX v2" (bagian 11).

**Alur A, pemain baru membuat room**

1. Membuka aplikasi, melihat layar memuat (N1), lalu login (01).
2. Melihat onboarding tiga slide (W1) dan menyetujui aturan data (W2).
3. Tiba di beranda (02), menekan "Buat Room".
4. Di lobi (03), membagikan kode lewat "Ajak Teman".
5. Membuka Room Settings (04), memilih mode, melihat cara mainnya (W3).
6. Setelah semua Ready, menekan "Mulai Game".
7. Hitung mundur (W4), ronde soal (M1 sampai M8 atau S1 sampai S8), hasil ronde (W5).
8. Hasil akhir (05), lalu "Main Lagi" atau "Balik ke Home".

**Alur B, pemain bergabung lewat undangan**

1. Mengetuk tautan `kuvka://r/{code}` atau mengetik kode di beranda (02).
2. Bila belum login, menyelesaikan login (01) lalu langsung masuk lobi (03).
3. Memilih tim, menekan "Ready", lalu menunggu host.

**Alur C, pemain kembali setelah koneksi putus**

1. Spanduk "Koneksi terputus. Reconnecting…" tampil (N4).
2. Aplikasi mengambil snapshot room dan melanjutkan dari ronde aktif.
3. Pemain lain melihat status away dan hitung mundur 30 detik (N8).

**Alur D, pemain mengelola datanya**

1. Dari beranda ke Profil (P1), lalu Pengaturan (P3).
2. Menghapus satu gambar (N10), semua gambar, atau akun (W8).

## 8. Kebutuhan Fungsional

Format kriteria penerimaan: **Jika** kondisi, **maka** hasil yang dapat diamati.

### 8.1 Autentikasi dan Orientasi

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-AUTH-01 | Login dengan Google | P0 | Jika pemain menekan "Masuk dengan Google" dan memilih akun, maka ia tiba di beranda dengan nama depan sebagai nama tampilan | 01 | 7.6 |
| FR-AUTH-02 | Sesi bertahan | P0 | Jika pemain menutup lalu membuka aplikasi, maka ia langsung tiba di beranda tanpa login ulang | N1, 02 | 7.6 |
| FR-AUTH-03 | Login gagal atau dibatalkan | P0 | Jika login tidak selesai, maka layar N2 tampil dengan tombol "Coba Masuk Lagi" | N2 | 10.8 |
| FR-AUTH-04 | Onboarding | P1 | Jika pemain login untuk pertama kali, maka tiga slide tampil satu kali dan dapat dilewati | W1 | Belum tercatat (bagian 15) |
| FR-AUTH-05 | Persetujuan privasi | P1 | Jika pemain baru belum menyetujui, maka ia tidak dapat masuk beranda. Jika menolak, maka sesi ditutup | W2 | Belum tercatat (bagian 15) |
| FR-AUTH-06 | Keluar | P0 | Jika pemain menekan "Keluar", maka sesi dihapus dari perangkat dan layar login tampil | P1, P3 | 7.6 |

### 8.2 Beranda dan Room

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-ROOM-01 | Membuat room | P0 | Jika pemain menekan "Buat Room", maka room baru dengan kode 6 karakter terbentuk dan pemain menjadi Host | 02, 03 | 4.1 |
| FR-ROOM-02 | Bergabung lewat kode | P0 | Jika kode benar dan room berstatus lobi, tidak penuh, dan tidak dikunci, maka pemain masuk lobi | 02, 03 | 4.1, 8 |
| FR-ROOM-03 | Batas 4 pemain | P0 | Jika lima pemain mencoba bergabung serentak, maka tepat empat yang masuk dan satu menerima "Room-nya udah penuh" | N12 | 8 |
| FR-ROOM-04 | Gagal bergabung | P0 | Jika kode salah, room penuh, dikunci, sudah mulai, atau pemain di-kick, maka pesan yang sesuai tampil di bawah kolom kode | N12 | 10.8 |
| FR-ROOM-05 | Tautan undangan | P1 | Jika pemain mengetuk `kuvka://r/{code}`, maka aplikasi membuka room itu setelah login | 01, 03 | 7.6 |
| FR-ROOM-06 | Berbagi kode | P0 | Jika pemain menekan "Salin Kode" atau "Ajak Teman", maka kode tersalin atau lembar bagikan ponsel terbuka | 03 | 10.4 |
| FR-ROOM-07 | Pindah Host | P0 | Jika Host keluar, maka pemain yang bergabung paling awal menjadi Host dan semua pemain melihatnya | 03, W7 | 4.1 |
| FR-ROOM-08 | Batas percobaan | P1 | Jika pemain mencoba bergabung lebih dari 10 kali per menit, maka ia menerima "Pelan-pelan ya" | N12 | 13 |

### 8.3 Lobi dan Room Settings

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-LOBBY-01 | Status Ready dan tim | P0 | Jika pemain mengubah Ready atau tim, maka semua pemain melihat perubahan itu dalam 1 detik | 03 | 4.2, 7.7 |
| FR-LOBBY-02 | Syarat mulai | P0 | Jika jumlah pemain, status Ready, atau jumlah soal belum memenuhi syarat, maka "Mulai Game" nonaktif dan alasannya tampil | N5 | 4.10 |
| FR-LOBBY-03 | Pengaturan oleh Host | P0 | Jika Host menyimpan Room Settings yang sah, maka semua pemain melihat ringkasannya. Pemain lain tidak dapat mengubahnya | 04 | 4.10 |
| FR-LOBBY-04 | Pilihan tidak sah | P0 | Jika mode tidak cocok dengan jumlah pemain atau Rounds melebihi jumlah soal, maka pilihan itu terkunci atau ditandai dan "Simpan" nonaktif | N6 | 4.10 |
| FR-LOBBY-05 | Lock Room | P1 | Jika Lock Room aktif, maka pemain baru ditolak dan pemain lama tetap dapat menyambung ulang | 03, 04 | 4.10 |
| FR-LOBBY-06 | Kick | P1 | Jika Host mengeluarkan pemain di lobi, maka pemain itu kembali ke beranda dengan pesan | N5, N12 | 4.1 |
| FR-LOBBY-07 | Cara main | P1 | Jika pemain membuka info sebuah mode, maka lembar cara main tampil dengan syarat pemain dan langkah bermain | W3 | Belum tercatat (bagian 15) |
| FR-LOBBY-08 | Main Lagi | P0 | Jika Host menekan "Main Lagi" pada hasil akhir, maka room yang sama kembali ke lobi dengan skor nol | 05 | 4.1 |
| FR-LOBBY-09 | Multi-Mode Playlist | P1 | Jika Host memilih lebih dari satu mode di Room Settings, maka mode tersimpan berurutan di `mode_queue` dan tombol "Lanjut: {Mode Berikutnya}" di hasil akhir memajukan room ke mode berikutnya dengan pengaturan bawaan mode tersebut | 03, 04, 05 | 4.10 |

### 8.4 Inti Permainan

Berlaku untuk semua mode kuis.

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-GAME-01 | Soal serentak | P0 | Jika ronde dimulai, maka semua pemain terhubung menerima soal yang sama dengan urutan opsi yang sama | W4, M1 | 7.7 |
| FR-GAME-02 | Satu jawaban | P0 | Jika pemain mengirim jawaban dua kali, maka hanya yang pertama tersimpan | M1 | 8 |
| FR-GAME-03 | Waktu dari server | P0 | Jika jam ponsel diubah, maka sisa waktu dan skor tidak berubah | M1 | 7.8, 8 |
| FR-GAME-04 | Ronde ditutup sekali | P0 | Jika beberapa ponsel meminta penutupan ronde bersamaan, maka skor dihitung tepat satu kali | W5 | 8 |
| FR-GAME-05 | Kunci jawaban tersembunyi | P0 | Jika ronde belum ditutup, maka kunci jawaban tidak ada pada data apa pun yang diterima ponsel | M1 | 7.5 |
| FR-GAME-06 | Tutup lebih awal | P0 | Jika semua pemain terhubung sudah menjawab, maka ronde ditutup tanpa menunggu waktu habis | M1 | 4.3 |
| FR-GAME-07 | Waktu habis | P0 | Jika pemain tidak menjawab sampai tenggat, maka ia mendapat 0 poin dan melihat "Time's Up!" | N7 | 4.3 |
| FR-GAME-08 | Hasil ronde | P0 | Jika ronde ditutup, maka jawaban benar, tambahan poin, dan klasemen tampil sebelum ronde berikutnya | W5 | 4.3 |
| FR-GAME-09 | Hasil akhir | P0 | Jika ronde terakhir selesai, maka pemenang atau "Seri nih!" tampil beserta skor akhir | 05 | 4.3 |
| FR-GAME-10 | Keluar saat bermain | P0 | Jika pemain menekan kembali saat bermain, maka dialog konfirmasi tampil dengan "Lanjut Main" sebagai tombol utama | W7 | 9.8 |

### 8.5 Mode Permainan

| ID | Mode | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-MODE-01 | Speed Battle | P0 | Jika jawaban benar, maka skor mengikuti rumus kecepatan. Pada 4 peserta, skor tim adalah jumlah skor anggotanya | M1, S1 | 4.3 |
| FR-MODE-02 | Survival | P1 | Jika jawaban salah atau kosong, maka nyawa berkurang satu. Jika tersisa satu peserta atau ronde habis, maka pertandingan selesai | M2, S2 | 4.6 |
| FR-MODE-03 | Tag Team | P1 | Jika bukan giliran pemain, maka opsinya nonaktif dan server menolak jawabannya | M3, S3 | 4.7 |
| FR-MODE-04 | Know Your Partner | P1 | Jika tebakan sama dengan jawaban subjek, maka kedua anggota mendapat 100 poin. Peran subjek bergantian tiap ronde | M4, S4 | 4.4 |
| FR-MODE-05 | Heart to Heart | P1 | Jika langkah 1 belum dikunci, maka langkah 2 tidak dapat dibuka. Jika keduanya saling menebak benar, maka bonus "Perfect Sync!" diberikan | M5, S5, S6 | 4.13 |
| FR-MODE-06 | Privasi Heart to Heart | P1 | Jika room berisi dua pasangan, maka rincian jawaban satu pasangan tidak diterima ponsel pasangan lain | M5 | 4.13, 7.7 |
| FR-MODE-07 | This or That | P1 | Jika pilihan kedua anggota sama, maka keduanya mendapat 100 poin dan persentase kekompakan tampil di akhir | M6, S7 | 4.5 |
| FR-MODE-08 | Doodle Date | P2 | Jika waktu habis, maka gambar terkirim otomatis, kedua gambar tampil berdampingan, dan tiap pemain dapat memberi satu reaksi | M7, S8 | 4.14 |
| FR-MODE-09 | Arcade Rush | P2 | Jika dua pemain bermain pada ronde yang sama, maka urutan benda jatuh mereka identik dan papan skor lawan bergerak selama bermain | M8 | 4.15 |

### 8.6 Bot

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-BOT-01 | Menambah bot | P1 | Jika Host menekan "Tambah Bot" pada mode yang mengizinkan, maka bot berlabel "BOT" mengisi slot kosong, paling banyak 3 | 03 | 4.11 |
| FR-BOT-02 | Bot dilarang pada mode pasangan | P1 | Jika Host berpindah ke mode tanpa bot, maka semua bot keluar dan pesan penjelasan tampil | N5, N6 | 4.10 |
| FR-BOT-03 | Tingkat bot | P1 | Jika Bot Level diubah, maka peluang benar dan waktu jawab bot mengikuti tabel tingkat | 04 | 4.11 |
| FR-BOT-04 | Bot tidak masuk statistik | P1 | Jika pertandingan selesai, maka bot tidak muncul pada riwayat dan statistik pemain | W6 | 4.11 |

### 8.7 Soal Study Case

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-CASE-01 | Question Style | P1 | Jika Host memilih Quick, Study Case, atau Mixed, maka soal yang muncul mengikuti pilihan itu | 04 | 4.16 |
| FR-CASE-02 | Waktu baca | P1 | Jika soal bergaya Study Case, maka selama 6 detik pertama opsi tidak dapat dipilih dan pengatur waktu belum berjalan | S2 | 4.16 |
| FR-CASE-03 | Tata letak teks panjang | P1 | Jika opsi berisi sampai 90 karakter, maka tidak ada teks yang terpotong pada lebar 360 dp | S1 sampai S7 | 10.9 |
| FR-CASE-04 | Keterangan soal serius | P1 | Jika Host memilih Study Case pada mode pasangan, maka lobi menampilkan "Soalnya agak serius" | 03 | 4.16 |
| FR-CASE-05 | Jeda setelah hasil | P2 | Jika pemain menekan "Tahan dulu" pada hasil ronde mode pasangan, maka ronde berikutnya tertunda paling lama 30 detik | S6 | 4.16 |

### 8.8 Gallery

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-GAL-01 | Gambar tersimpan | P2 | Jika pertandingan Doodle Date selesai, maka gambar pemain dan pasangannya muncul berdampingan di Gallery | 06 | 4.14 |
| FR-GAL-02 | Hanya untuk peserta room | P2 | Jika pemain bukan peserta room terkait, maka gambar itu tidak dapat ia baca | 06 | 7.5 |
| FR-GAL-03 | Simpan ke ponsel | P2 | Jika pemain menekan "Simpan Gambar" dan memberi izin, maka gambar tersimpan di galeri ponsel | W9 | 19.7 |
| FR-GAL-04 | Hapus gambar | P2 | Jika pemain mengonfirmasi hapus, maka gambarnya hilang permanen dan gambar pasangannya tetap ada | N10 | 4.14 |
| FR-GAL-05 | Gallery kosong | P2 | Jika belum ada gambar, maka layar kosong tampil dengan ajakan bermain | N9 | 10.8 |
| FR-GAL-06 | Gallery berhalaman | P2 | Jika pemain membuka Gallery, maka hanya 12 pasang gambar pertama diminta ke backend. Jika pemain menggulir mendekati ujung, maka 12 pasang berikutnya diminta dengan kursor. Jika data habis, maka tidak ada permintaan baru. Jika satu halaman gagal, maka baris galat dengan "Coba Lagi" tampil dan halaman yang sudah ada tetap terlihat | 06 | 9.9 |

### 8.9 Profil, Riwayat, dan Pengaturan

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-PROF-01 | Profil | P1 | Jika pemain membuka Profil, maka nama, avatar, Match, Win, Kekompakan, pasangan tersering, dan tiga mode favorit tampil | P1 | 10.7 |
| FR-PROF-02 | Edit profil | P1 | Jika nama kosong atau lebih dari 20 karakter, maka "Simpan" nonaktif dan pesan galat tampil | P2 | 10.7 |
| FR-PROF-03 | Riwayat main | P1 | Jika pemain membuka riwayat, maka pertandingan selesai tampil dari yang terbaru dan dapat disaring | W6 | Belum tercatat (bagian 15) |
| FR-PROF-07 | Riwayat berhalaman | P1 | Jika pemain membuka riwayat, maka hanya 20 baris pertama diminta ke backend. Jika pemain menggulir mendekati ujung, maka 20 baris berikutnya diminta dengan kursor. Jika data habis, maka tidak ada permintaan baru. Jika pemain memilih filter, maka server yang menyaring | W6 | 9.9 |
| FR-PROF-04 | Pengaturan perangkat | P1 | Jika pemain mengubah Lite Mode, maskot bergerak, getar, atau konfirmasi Clear, maka pilihan itu bertahan setelah aplikasi ditutup | P3 | 10.7 |
| FR-PROF-05 | Hapus semua gambar | P2 | Jika pemain mengonfirmasi, maka semua gambarnya terhapus permanen | P3, N10 | 10.7 |
| FR-PROF-06 | Hapus akun | P1 | Jika pemain mengetik "HAPUS" dan mengonfirmasi, maka akun, profil, dan gambarnya terhapus, dan namanya pada riwayat pemain lain menjadi "Pemain" | W8 | 10.7 |

### 8.10 Ketahanan dan Negative Case

| ID | Kebutuhan | Prioritas | Kriteria penerimaan | Layar | `CLAUDE.md` |
|---|---|---|---|---|---|
| FR-NEG-01 | Luring | P0 | Jika jaringan hilang, maka layar luring tampil dan aplikasi pulih sendiri saat jaringan kembali | N3 | 10.8 |
| FR-NEG-02 | Menyambung ulang | P0 | Jika koneksi putus saat bermain lalu kembali, maka pemain melanjutkan dari ronde aktif dengan state yang benar | N4 | 4.9, 7.7 |
| FR-NEG-03 | Pemain away | P0 | Jika pemain manusia terhubung kurang dari batas selama 30 detik, maka pertandingan selesai dan skor sejauh itu tersimpan | N8 | 4.9 |
| FR-NEG-04 | Galat tak terduga | P0 | Jika terjadi galat yang tidak tertangani, maka layar "Ups, ada yang salah" tampil dengan "Coba Lagi" dan "Balik ke Home" | N11 | 10.8 |
| FR-NEG-05 | Gambar gagal dimuat | P1 | Jika gambar soal tidak termuat, maka kotak polos tampil dan soal tetap dapat dijawab | M1 | 7.11 |
| FR-NEG-06 | Aksi permanen | P1 | Jika aksi tidak dapat dibatalkan, maka dialog konfirmasi tampil dengan aksi aman sebagai tombol utama | N10, W7, W8 | 10.8 |

## 9. Kebutuhan Nonfungsional

### 9.1 Realtime

| ID | Kebutuhan | Kriteria |
|---|---|---|
| NFR-RT-01 | Kejadian ronde sampai serentak | Selisih waktu terima `round.started` antarpemain pada jaringan 4G normal tidak terasa oleh pemain |
| NFR-RT-02 | Server sebagai sumber kebenaran | Ponsel hanya mengirim niat. Skor, waktu, dan perpindahan status diputuskan server |
| NFR-RT-03 | Tahan terhadap event yang hilang | Aplikasi mengambil snapshot saat tersambung kembali, saat kembali ke latar depan, dan saat tenggat lewat 2 detik tanpa event |
| NFR-RT-04 | Tanpa race condition | Setiap risiko pada tabel `CLAUDE.md` bagian 8 memiliki penanganannya |
| NFR-RT-05 | WebSocket sebagai transport | Semua kejadian langsung (status room, ronde, skor, presence, skor arcade) berjalan lewat satu koneksi WebSocket Supabase Realtime. Tidak ada polling HTTP untuk menunggu kejadian. Saat koneksi putus, aplikasi menyambung ulang dengan jeda 1, 2, 4, lalu 8 detik dan mengambil snapshot |
| NFR-PAGE-01 | Paginasi dari backend | Setiap daftar yang dapat tumbuh diambil per halaman lewat kursor dengan maksimal 50 baris per panggilan. Klien tidak memuat seluruh data di awal dan tidak memakai `offset` (`CLAUDE.md` 9.9) |

### 9.2 Performa, Keamanan, dan Mutu

| ID | Bidang | Kebutuhan | Rujukan `CLAUDE.md` |
|---|---|---|---|
| NFR-PERF-01 | Performa | Memenuhi seluruh anggaran pada perangkat acuan | 19.1, 19.2 |
| NFR-PERF-02 | Performa | Lite Mode aktif otomatis pada perangkat lemah dan dapat ditimpa pemain | 19.4 |
| NFR-SEC-01 | Keamanan | RLS aktif pada semua tabel dan klien tidak menulis langsung ke tabel gim | 7.5, 13 |
| NFR-SEC-02 | Keamanan | Kunci `service_role` dan kunci R2 tidak pernah berada di aplikasi atau repositori | 13 |
| NFR-PRIV-01 | Privasi | Hanya nama depan, skor, riwayat, jawaban, dan gambar yang disimpan. Foto profil, kontak, dan lokasi tidak diambil | 7.6 |
| NFR-PRIV-02 | Privasi | Pemain dapat menghapus gambar dan akunnya sendiri dari dalam aplikasi | 10.7 |
| NFR-A11Y-01 | Aksesibilitas | Target sentuh minimal 48 dp, kontras WCAG 2.1 AA, status tidak hanya lewat warna, dan label untuk pembaca layar | 10.3, 10.5 |
| NFR-A11Y-02 | Aksesibilitas | Tidak ada teks terpotong pada skala fon sistem 1,3 kali | 9.8, 10.9 |
| NFR-COST-01 | Biaya | Semua layanan berjalan pada paket gratis | 12 |
| NFR-STACK-01 | Stack | Aplikasi memakai React Native (Expo), Supabase, dan Cloudflare R2 saja. Tidak ada backend, penyimpanan gambar, atau transport realtime lain | 6 |
| NFR-QUAL-01 | Mutu kode | Mengikuti standar kode, aturan komentar, penamaan, dan bahasa | 9 |
| NFR-QUAL-02 | Pengujian | TDD dengan unit test untuk `@game`, service, store, hook, dan komponen | 11 |
| NFR-COMPAT-01 | Kompatibilitas | Android 8 ke atas, orientasi tegak, lebar layar 320 sampai 430 dp | 9.8, 19.1 |

## 10. Kebutuhan Konten

| ID | Kebutuhan | Kriteria | `CLAUDE.md` |
|---|---|---|---|
| CR-01 | Jumlah soal | Minimal 60 soal aktif per kategori, paling sedikit separuhnya Study Case | 4.12, 4.16 |
| CR-02 | Soal berkunci jawaban | Kunci dapat dibuktikan lewat hitungan, logika, atau pengetahuan umum yang mapan | 4.16 |
| CR-03 | Soal mode pasangan | Tanpa kunci jawaban, setiap opsi sama terhormatnya, cerita situasi netral | 4.16 |
| CR-04 | Topik terlarang | Tidak ada konten seksual, perselingkuhan, kekerasan, riwayat hubungan lama, kondisi kesehatan pribadi, diagnosis, atau dosis obat | 4.4, 4.16 |
| CR-05 | Nada | Indonesia santai, hangat, tidak mengejek jawaban salah | 4.12, 5 |
| CR-06 | Dapat disunting | Pemilik produk menyunting soal di Table Editor Supabase tanpa merusak gim | 7.10 |
| CR-07 | Teks antarmuka | Semua teks berasal dari `src/copy/copy.ts` dan mengikuti pembagian bahasa | 5, 9.7 |

## 11. Peta Layar

Semua layar berada pada kanvas "Kuvka Mobile UI/UX v2" berukuran 390 × 844.

| Kelompok | Kode | Layar |
|---|---|---|
| Aset | A1, A2 | Brand kit, maskot dan shape buddies |
| Alur utama | 01 sampai 06 | Login, Beranda, Lobi, Room Settings, Hasil Akhir, Gallery |
| Mode | M1 sampai M8 | Speed Battle, Survival, Tag Team, Know Your Partner, Heart to Heart (langkah 2 dan hasil ronde), This or That, Doodle Date (menggambar dan hasil ronde), Arcade Rush |
| Profil | P1 sampai P3 | Profil, Edit Profil, Pengaturan aplikasi |
| Negative case | N1 sampai N12 | Memuat, login gagal, luring, menyambung ulang, lobi belum bisa mulai, pilihan pengaturan tidak sah, waktu habis, pasangan away, Gallery kosong, konfirmasi hapus, galat server, gagal gabung room |
| Layar wajib | W1 sampai W9 | Onboarding, persetujuan privasi, cara main, hitung mundur, hasil ronde, riwayat main, keluar dari game, hapus akun, izin simpan gambar |
| Study Case | S1 sampai S8 | Versi soal panjang untuk Speed Battle, Survival (waktu baca), Tag Team, Know Your Partner, Heart to Heart (langkah 1 dan hasil), This or That, Doodle Date |

Layar yang belum ada di kanvas tetapi dibutuhkan: Heart to Heart langkah 1 versi Quick, hasil ronde This or That dan Know Your Partner, hasil ronde Survival dan Tag Team, hasil akhir mode pasangan dengan persentase kekompakan, dan hasil ronde Arcade Rush. Sebelum mengerjakannya, Claude meminta desainnya atau mengusulkan susunan berdasarkan layar terdekat.

## 12. Arsitektur Ringkas

Rincian lengkap berada pada `CLAUDE.md` bagian 6 sampai 8.

| Bagian | Pilihan |
|---|---|
| Aplikasi | React Native dengan Expo, TypeScript strict |
| Backend | Supabase: Postgres, Auth, Realtime, Edge Functions |
| Realtime | WebSocket (WSS) lewat Supabase Realtime. Satu channel privat per room, event dikirim dari dalam transaksi basis data |
| Daftar data | Diambil per halaman dari backend dengan kursor, tidak dimuat sekaligus |
| Logika gim | Modul murni `@game`, dipakai aplikasi dan Edge Function `game-engine` |
| Gambar konten | Cloudflare R2 |
| Gambar pemain | Data goresan di tabel `drawings` |
| Kanvas | Skia untuk Doodle Date, Arcade Rush, dan Gallery |

Tidak ada server yang selalu menyala. Pergantian ronde dipicu ponsel pemain dan diputuskan server lewat compare-and-set.

### 12.1 Tech Stack Tetap

Tiga pilar berikut ditetapkan dan tidak diganti selama tahap eksperimen. Mengganti salah satunya memerlukan keputusan pemilik produk dan pembaruan dokumen ini.

| Pilar | Peran | Alasan |
|---|---|---|
| **React Native (Expo)** | Seluruh antarmuka Android dan iOS | Satu basis kode, jalan di ponsel kelas pemula |
| **Supabase** | Satu-satunya backend: basis data, autentikasi, realtime, fungsi server | Paket gratis, tanpa server yang dirawat (G6) |
| **Cloudflare R2** | Satu-satunya penyimpanan gambar konten | Tanpa biaya egress, paket gratis (G6) |

Pembagian jalur komunikasi:

- **WebSocket (WSS)** membawa semua kejadian langsung: status room, soal, hasil ronde, skor, presence, dan skor arcade. Aplikasi memakai satu koneksi untuk semua channel. Polling tidak dipakai.
- **HTTPS** membawa aksi tunggal pemain (RPC dan Edge Function), snapshot room, dan pengambilan halaman data.

### 12.2 Pengambilan Data Berhalaman

Daftar yang dapat bertambah panjang selalu diambil per halaman dari backend.

- Layar meminta halaman pertama saat dibuka dan halaman berikutnya hanya saat pemain menggulir mendekati ujung daftar.
- Aplikasi tidak memuat seluruh data di awal lalu memotongnya di sisi klien.
- Berlaku untuk riwayat main (W6, 20 baris per halaman) dan Gallery (06, 12 pasang gambar per halaman). Riwayat singkat di Beranda (02) berisi 5 baris dan tidak berhalaman.
- Penyaringan riwayat dikerjakan server, bukan klien.
- Aturan teknis rinci: `CLAUDE.md` bagian 9.9.

## 13. Ketergantungan dan Tugas Pemilik Produk

Claude tidak dapat mengerjakan butir berikut. Pekerjaan terkait menunggu sampai butirnya selesai.

| ID | Tugas | Dibutuhkan oleh |
|---|---|---|
| DEP-01 | Membuat proyek Supabase `kuvka-dev` dan `kuvka-prod`, lalu menghubungkan MCP Supabase | Semua rilis |
| DEP-02 | Mengaktifkan login Google: client ID di Google Cloud dan penyedia di Supabase | R1 |
| DEP-03 | Membuat bucket R2 `kuvka-assets` dan mengisi `EXPO_PUBLIC_ASSET_BASE_URL` | R1 |
| DEP-04 | Menyediakan berkas fon Plus Jakarta Sans dan Lilita One di `assets/fonts/` | R1 |
| DEP-05 | Menyediakan ikon aplikasi dan layar pembuka | R1 |
| DEP-06 | Mengunduh dan mengunggah gambar bendera, gambar soal, dan ilustrasi sesuai `ASSETS.md` | R2 |
| DEP-07 | Menulis Kebijakan Privasi dan Ketentuan Main yang ditautkan dari layar W2 | R1 |
| DEP-08 | Menaruh tangkapan layar acuan gaya di `docs/design-reference/` | R1 |
| DEP-09 | Memeriksa kelancaran, ukuran APK, dan waktu buka pada ponsel acuan | R6 |
| DEP-10 | Meninjau dan menyunting bank soal awal, terutama soal Study Case mode pasangan | R2, R3 |

## 14. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Batas paket gratis Supabase terlampaui atau proyek dijeda | Gim tidak dapat dimainkan | Layar memuat yang sabar (N1), pemilik produk memantau dasbor |
| Koneksi WebSocket sering putus pada jaringan lemah | Event ronde terlewat | Snapshot saat tersambung kembali, jeda sambung ulang 1, 2, 4, 8 detik, `round_no` pada setiap event (NFR-RT-03) |
| Daftar riwayat atau Gallery tumbuh besar | Layar lambat, data terbuang | Paginasi berkursor dari backend, maksimal 50 baris per panggilan (NFR-PAGE-01) |
| SQL, RLS, Edge Function, dan Realtime tidak tercakup uji otomatis | Cacat lolos ke penguji | Fungsi SQL dibuat tipis, perhitungan di `@game` yang teruji, advisor Supabase dijalankan setelah tiap migrasi |
| Skor Arcade Rush berasal dari ponsel | Pemain dapat berbuat curang sampai batas atas | Batas skor per detik di server. Risiko diterima karena room privat |
| Aset berhak cipta dari pencarian Google | Masalah hukum bila tersebar | Status `placeholder`, APK hanya untuk penguji, diganti sebelum rilis publik |
| Soal Study Case mode pasangan memicu perselisihan | Pengalaman buruk | Aturan isi CR-03 dan CR-04, keterangan "Soalnya agak serius", tinjauan pemilik produk (DEP-10) |
| Angka keseimbangan belum diuji | Mode terasa terlalu mudah atau sulit | Semua angka berada di satu modul `@game` agar mudah disetel |
| Skia memperbesar APK dan butuh development build | Unduhan lebih besar, pengembangan lebih lambat | Layar kanvas dimuat malas, anggaran APK 40 MB |
| Rilis ke toko aplikasi berbayar | Jangkauan terbatas | Distribusi APK selama eksperimen |

## 15. Keputusan Terbuka

Butir berikut perlu jawaban pemilik produk. Claude tidak menebak jawabannya.

| ID | Pertanyaan | Dampak bila belum dijawab |
|---|---|---|
| OQ-01 | Layar W1, W2, W3, W6, W7, W8, dan W9 sudah ada di kanvas tetapi belum tercatat di `CLAUDE.md`. Apakah aturannya dimasukkan ke `CLAUDE.md`? | Claude membangun dari PRD dan kanvas saja |
| OQ-02 | Layar P3 di kanvas masih memuat kartu "Pasang Kuvka di HP" dari versi PWA. Apakah kartu itu dihapus? | Claude tidak membangun kartu tersebut |
| OQ-03 | Gambar Doodle Date disimpan sebagai data goresan, tidak sebagai berkas di R2. Apakah ini diterima? | Rancangan saat ini dipakai |
| OQ-04 | Apakah Heart to Heart memerlukan langkah ketiga, yaitu menebak tebakan pasangan? | Dua langkah dipakai |
| OQ-05 | Apakah warna avatar, pengaturan getar, dan hapus akun dipertahankan? Ketiganya ditambahkan saat merancang layar | Ketiganya dibangun |
| OQ-06 | Berapa target akhir metrik pada bagian 5? | Target usulan dipakai |
| OQ-07 | Apakah build iOS dikerjakan? Ini memerlukan keanggotaan pengembang Apple | Hanya Android |
| OQ-08 | Angka waktu baca 6 detik, peluang Study Case 60% pada Mixed, tingkat bot, dan nilai benda arcade belum diuji. Siapa yang menyetelnya dan kapan? | Angka awal dipakai |
| OQ-09 | Layar yang belum ada di kanvas (bagian 11) dirancang lebih dahulu atau diusulkan Claude saat membangun? | Claude mengusulkan dan menunggu persetujuan |
| OQ-10 | Aturan `CLAUDE.md` bagian 9.7 menyebut hanya `CLAUDE.md` yang berbahasa Indonesia, sedangkan PRD ini berbahasa Indonesia. Apakah PRD menjadi pengecualian kedua? | PRD tetap berbahasa Indonesia |

## 16. Cara Memakai PRD Ini Bersama Claude Code

Bagian ini menerapkan anjuran Anthropic untuk bekerja dengan Claude: beri konteks dan alasan, tulis instruksi yang jelas dan spesifik, beri contoh, tetapkan kriteria selesai yang dapat diperiksa, dan pecah pekerjaan besar menjadi langkah kecil.

**Satu tugas, satu kebutuhan.** Sebut ID-nya, contoh: "Kerjakan FR-ROOM-02 dan FR-ROOM-03". Hindari permintaan seperti "buat fitur room".

**Urutan kerja Claude untuk setiap tugas:**

1. Buka `TASK.md`, cari butir terkait, periksa ketergantungannya, dan tandai `- [~]`. Lalu baca baris kebutuhan di PRD ini, bagian `CLAUDE.md` yang dirujuk, dan layar kanvas yang dirujuk.
2. Sampaikan rencana singkat bila perubahan menyentuh lebih dari 3 berkas.
3. Tulis unit test yang gagal dari kriteria penerimaan.
4. Tulis kode sampai lulus, lalu rapikan.
5. Periksa Definisi Selesai (`CLAUDE.md` bagian 16).
6. Perbarui `TASK.md`: centang `- [x]` butir yang selesai, tandai `- [!]` yang terblokir, tambahkan butir baru untuk temuan, dan perbarui tabel ringkasan.
7. Laporkan: ID kebutuhan dan ID butir `TASK.md` yang selesai, asumsi, bagian yang tidak tercakup unit test, dan butir bagian 15 yang tersentuh.

**Contoh permintaan yang baik:**

```
Kerjakan FR-GAME-02 (satu jawaban per pemain per ronde).
Layar: M1. Aturan: CLAUDE.md bagian 8.
Selesai bila: unit test submitAnswer lulus untuk kiriman ganda,
dan migrasi berisi constraint unik beserta fungsi submit_answer.
```

**Batas kewenangan Claude:**

- Claude tidak menambah fitur di luar bagian 8 dan tidak membangun butir pada bagian 3.2.
- Claude tidak mengubah lingkup, prioritas, atau kriteria penerimaan. Usulan perubahan disampaikan sebagai pertanyaan.
- Bila kriteria penerimaan tidak dapat diperiksa dengan unit test, Claude menyebutnya dan menyerahkan pemeriksaan kepada pemilik produk.
- Bila kanvas, PRD, dan `CLAUDE.md` berbeda, Claude mengikuti urutan pada bagian 0 atau bertanya.

**Pembaruan `TASK.md`.** `TASK.md` memecah PRD ini menjadi butir kerja kecil yang dapat dicentang. Setiap tugas wajib memperbarui `TASK.md` pada commit yang sama dengan kodenya (`CLAUDE.md` bagian 2.1). Tugas yang selesai tanpa pembaruan itu dianggap belum selesai. Saat PRD berubah, pemilik produk menambah atau menyesuaikan butir `TASK.md` yang terdampak pada tugas yang sama.

**Pembaruan dokumen.** Saat sebuah keputusan terbuka dijawab, pemilik produk memperbarui PRD ini dan `CLAUDE.md` pada tugas yang sama, lalu menaikkan versi dokumen.

## 17. Glosarium

| Istilah | Arti |
|---|---|
| Room | Ruang bermain privat untuk 2 sampai 4 peserta |
| Host | Pembuat room yang mengatur dan memulai pertandingan |
| Peserta | Pemain manusia atau bot di dalam room |
| Ronde | Satu soal, satu tema gambar, atau satu sesi arcade |
| Pertandingan | Rangkaian ronde dari "Mulai Game" sampai hasil akhir |
| Quick | Soal pendek tanpa cerita situasi |
| Study Case | Soal berisi cerita situasi sehari-hari dengan opsi yang lebih panjang |
| Waktu baca | 6 detik pertama soal Study Case saat opsi belum dapat dipilih |
| Subjek | Pemain yang menjawab tentang dirinya pada mode pasangan |
| Match | Jawaban atau tebakan yang cocok dalam satu pasangan. Juga dipakai sebagai hitungan pertandingan selesai pada profil |
| Kekompakan | Persentase tebakan atau pilihan yang cocok pada mode pasangan |
| Lite Mode | Tampilan tanpa animasi untuk perangkat lemah |
| Negative case | Keadaan gagal, kosong, atau terputus yang memiliki tampilannya sendiri |
| `@game` | Modul aturan gim murni yang dipakai aplikasi dan server |
| WebSocket (WSS) | Koneksi dua arah yang tetap terbuka. Dipakai Supabase Realtime untuk mengirim kejadian langsung tanpa polling |
| Kursor | Penanda posisi (`created_at` dan `id` baris terakhir) yang dikirim ke backend untuk meminta halaman berikutnya |
| Paginasi | Pengambilan daftar sebagian demi sebagian dari backend, bukan sekaligus |

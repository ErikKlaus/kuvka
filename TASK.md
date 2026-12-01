# TASK.md: Daftar Kerja Kuvka

Daftar kerja tunggal proyek, dipecah dari `PRD.md` (apa), `AGENTS.md` (bagaimana), dan kanvas "Kuvka Mobile UI/UX v2" (seperti apa). Urutan tahap mengikuti `AGENTS.md` bagian 15. Total 460 butir.

## Aturan Wajib (AGENTS.md bagian 2.1)

- Buka berkas ini sebelum mengerjakan tugas apa pun. Periksa baris "Bergantung".
- Tandai `- [~]` saat mulai, `- [x]` saat Definisi Selesai (`AGENTS.md` bagian 16) terpenuhi, pada commit yang sama dengan kodenya.
- Terblokir: `- [!]` dan satu baris alasan di bawah butir. Batal: `- [-]` dan satu baris alasan. Butir tidak dihapus.
- Temuan baru ditambahkan sebagai butir baru dengan ID berikutnya dari prefix tahapnya.
- Pesan commit menyebut ID butir, contoh `feat(rooms): add atomic join service (ROOM-07)`.
- Perbarui tabel ringkasan di bawah setiap kali status berubah.
- Tugas selesai tanpa memperbarui berkas ini dianggap belum selesai.

| Penanda | Arti |
|---|---|
| `- [ ]` | Belum dikerjakan |
| `- [~]` | Sedang dikerjakan |
| `- [x]` | Selesai |
| `- [!]` | Terblokir |
| `- [-]` | Dibatalkan |

## Ringkasan

| Tahap | Prefix | Butir | Selesai | Berjalan | Terblokir | Batal | Sisa |
|---|---|---|---|---|---|---|---|
| Tahap 1 dan 2: Kerangka, tooling, tema, komponen dasar | SETUP 28, UI 47, DOC 13 | 88 | 81 | 0 | 7 | 0 | 0 |
| Tahap 3 dan 4: Basis data, RLS, seed, autentikasi, navigasi | DB 41, AUTH 29 | 70 | 64 | 0 | 1 | 0 | 5 |
| Tahap 5 dan 6: Modul @game, room, lobi, realtime | GAME 33, ROOM 47 | 80 | 78 | 0 | 0 | 0 | 2 |
| Tahap 7 sampai 10: Game engine, Speed Battle, bot, mode lain | ENG 33, BOT 12, MODE 35 | 80 | 78 | 0 | 0 | 0 | 2 |
| Tahap 11 sampai 13: Doodle Date, Gallery, Arcade Rush, profil | DOODLE 32, ARC 27, PROF 28 | 87 | 0 | 0 | 0 | 0 | 87 |
| Tahap 13 sampai 15: Negative case, aksesibilitas, rilis | NEG 23, A11Y 22, REL 17 | 62 | 24 | 0 | 0 | 0 | 38 |
| **Total** | | **467** | **325** | **0** | **8** | **0** | **134** |

Prefix: SETUP kerangka dan tooling, UI tema dan komponen, DOC dokumen dan aset, DB basis data, AUTH autentikasi dan navigasi, GAME modul `@game`, ROOM lobi dan realtime, ENG game engine dan Speed Battle, BOT bot, MODE mode lain, DOODLE Doodle Date dan Gallery, ARC Arcade Rush, PROF profil dan pengaturan, NEG negative case, A11Y aksesibilitas dan performa, REL rilis.

Catatan: kanvas berisi 50 layar, bukan 51 seperti tertulis di PRD. Butir DOC memuat rekonsiliasinya.

---

## Tahap 1 dan 2: Kerangka, Tooling, Tema, Komponen Dasar

Menyiapkan kerangka Expo, tooling mutu, tema, komponen dasar, maskot, dan dokumen aset sehingga tahap berikutnya dibangun di atas fondasi yang teruji.

### Tahap 1: Kerangka dan Tooling (SETUP)

- [x] **SETUP-01** Hapus kode template Expo yang tidak terpakai
  - Rujukan: AGENTS.md 9.1 (tanpa dead code), 15 tahap 1
  - Selesai bila: `src/app/explore.tsx`, `src/components/{animated-icon*,app-tabs*,hint-row,web-badge,external-link}`, `scripts/reset-project.js`, aset `react-logo*`, `expo-badge*`, `tutorial-web.png` terhapus; aplikasi tetap terkompilasi
  - Bergantung: -
- [x] **SETUP-02** Aktifkan TypeScript strict dan larang `any`
  - Rujukan: AGENTS.md 9.2, 6
  - Selesai bila: `tsconfig.json` memuat `strict: true` dan `noUncheckedIndexedAccess`; `npm run typecheck` lulus pada kode yang ada
  - Bergantung: SETUP-01
- [x] **SETUP-03** Definisikan alias impor satu kali di `tsconfig.json`
  - Rujukan: AGENTS.md 7.1 (disesuaikan dengan expo-router: kode di `src/`, rute di `src/app`)
  - Selesai bila: `@components`, `@screens`, `@navigation`, `@services`, `@stores`, `@hooks`, `@theme`, `@copy`, `@utils`, `@types`, `@game`, `@constants` terdaftar; `@game` menunjuk `supabase/functions/_shared/game`
  - Bergantung: SETUP-02
- [x] **SETUP-04** Pastikan Metro membaca alias dari `tsconfig.json`
  - Rujukan: AGENTS.md 7.1 (alias dibaca Babel dan Metro dari sana)
  - Selesai bila: impor `@game/...` dan `@copy/...` terselesaikan saat bundling; tidak ada definisi alias ganda di berkas lain
  - Bergantung: SETUP-03
- [x] **SETUP-05** Putuskan peta folder expo-router terhadap struktur 7.1
  - Rujukan: AGENTS.md 7.1, 7.2; PRD 12
  - Selesai bila: catatan keputusan di README.md menjelaskan bahwa `src/app` hanya berisi rute tipis yang merender `@screens`; folder `components`, `screens`, `services`, `stores`, `hooks`, `utils`, `types` dibuat sesuai kebutuhan tugas berikutnya
  - Bergantung: SETUP-01
- [x] **SETUP-06** Pasang dan konfigurasikan Prettier
  - Rujukan: AGENTS.md 9.2 (panjang baris 100)
  - Selesai bila: `.prettierrc` dengan `printWidth: 100`; skrip `format:check` lulus
  - Bergantung: SETUP-02
- [x] **SETUP-07** Konfigurasikan ESLint dasar dengan integrasi Prettier
  - Rujukan: AGENTS.md 9.2, 19.6
  - Selesai bila: `npm run lint` menjalankan ESLint dan pemeriksaan Prettier tanpa galat pada kode yang ada
  - Bergantung: SETUP-06
- [x] **SETUP-08** Tambahkan aturan ESLint khusus Kuvka
  - Rujukan: AGENTS.md 9.2, 9.8, 19.6, 7.1
  - Selesai bila: aturan menolak gaya inline, `console.log`, `any`, `@ts-ignore`, dan impor relatif bertingkat `../../../`; satu berkas fixture membuktikan tiap aturan menyala
  - Bergantung: SETUP-07, SETUP-03
- [x] **SETUP-09** Pasang Jest dengan preset `jest-expo` dan pemetaan alias
  - Rujukan: AGENTS.md 11, 6
  - Selesai bila: `jest.config` memetakan semua alias dari `tsconfig.json`; `npm test` menjalankan `appConstants.test.ts`, `copyFlow.test.ts`, `copyStates.test.ts` tanpa jaringan
  - Bergantung: SETUP-03
- [x] **SETUP-10** Pasang React Native Testing Library dan satu uji komponen contoh
  - Rujukan: AGENTS.md 11
  - Selesai bila: `@testing-library/react-native` terpasang; uji `renders text from copy` lulus
  - Bergantung: SETUP-09
- [x] **SETUP-11** Pasang Husky dan lint-staged
  - Rujukan: AGENTS.md 9.2 (lint dan format otomatis sebelum commit), 6
  - Selesai bila: hook `pre-commit` menjalankan lint-staged (ESLint dan Prettier pada berkas berubah); commit dengan pelanggaran lint ditolak
  - Bergantung: SETUP-07
- [x] **SETUP-12** Tambahkan typecheck dan suite uji ke hook `pre-commit`
  - Rujukan: AGENTS.md 11 (seluruh suite sebelum commit), 16
  - Selesai bila: `pre-commit` menjalankan `npm run typecheck` dan `npm test`; kegagalan salah satunya membatalkan commit
  - Bergantung: SETUP-11, SETUP-13
- [x] **SETUP-13** Tambahkan skrip npm `typecheck`, `test`, `lint`, `format`, `optimize-assets`
  - Rujukan: AGENTS.md 14
  - Selesai bila: kelima skrip ada di `package.json` sesuai tabel perintah bagian 14; skrip `reset-project` dihapus
  - Bergantung: SETUP-09
- [x] **SETUP-14** Tulis `fileNaming.test.ts` untuk pola nama berkas
  - Rujukan: AGENTS.md 9.3, 9.7
  - Selesai bila: uji `rejects file names that break the naming table` memeriksa `src/` dan `supabase/` dan menolak `utils2.ts`, `NewLobby.tsx`, `final.styles.ts`
  - Bergantung: SETUP-09
- [x] **SETUP-15** Pasang dependensi stack tabel 6 lewat `npx expo install`
  - Rujukan: AGENTS.md 6 (tidak menambah di luar tabel), 2 aturan 4
  - Selesai bila: `@shopify/react-native-skia`, `react-native-svg`, `zustand`, `@react-native-async-storage/async-storage`, `expo-secure-store`, `expo-haptics`, `expo-media-library`, `@react-native-community/netinfo`, `@supabase/supabase-js` terpasang; tidak ada paket di luar tabel
  - Bergantung: SETUP-01
- [x] **SETUP-16** Konversi `app.json` menjadi `app.config.ts`
  - Rujukan: AGENTS.md 6, 9.8, 12; NFR performa PRD 9.2
  - Selesai bila: `app.config.ts` mengunci orientasi tegak, skema `kuvka`, paket Android, Hermes aktif, plugin Skia dan Reanimated; `app.json` dihapus
  - Bergantung: SETUP-02
- [x] **SETUP-17** Terapkan skema tautan `kuvka://r/{code}`
  - Rujukan: AGENTS.md 4.1, 7.6, 13; PRD 8.2
  - Selesai bila: intent filter Android untuk `kuvka://r/*` terdaftar; uji `parses a valid invite link` pada `parseInviteLink` menolak kode bukan 6 karakter dan mengabaikan parameter lain
  - Bergantung: SETUP-16, SETUP-09
- [x] **SETUP-18** Buat `eas.json` dengan profil `development`, `preview`, `production`
  - Rujukan: AGENTS.md 12, 14
  - Selesai bila: `preview` menghasilkan APK, `development` memakai development client; tidak ada rahasia di berkas
  - Bergantung: SETUP-16
- [x] **SETUP-19** Tambahkan `expo-dev-client` dan dokumentasikan alur development build
  - Rujukan: AGENTS.md 6 (Skia tidak jalan di Expo Go), 14
  - Selesai bila: README.md menjelaskan `npx expo run:android` dan `npx expo start --dev-client`
  - Bergantung: SETUP-15, SETUP-18
- [x] **SETUP-20** Buat `.env.example` dan pembaca variabel lingkungan bertipe
  - Rujukan: AGENTS.md 12, 13; `src/constants/app/env.ts`
  - Selesai bila: `.env.example` memuat empat nama `EXPO_PUBLIC_*` tanpa nilai; uji `throws when a required env var is missing` lulus
  - Bergantung: SETUP-09
- [x] **SETUP-21** Perbarui `.gitignore` untuk `assets_raw/`, `assets_out/`, `.env`
  - Rujukan: AGENTS.md 18.2, 12
  - Selesai bila: ketiganya diabaikan git; `.env.example` tetap terlacak
  - Bergantung: -
- [x] **SETUP-22** Tulis uji skrip `optimize-assets` untuk batas ukuran
  - Rujukan: AGENTS.md 18.3, 19.6
  - Selesai bila: uji `rejects a file above the size limit` menyebut nama berkas dan ukurannya, dan menolak dimensi di atas batas per jenis
  - Bergantung: SETUP-09
- [x] **SETUP-23** Implementasikan `scripts/optimizeAssets.ts` dengan `sharp`
  - Rujukan: AGENTS.md 6 (`sharp` dependensi pengembangan), 18.2, 18.3
  - Selesai bila: skrip mengubah ukuran dan format dari `assets_raw/` ke `assets_out/` (WebP q75/q80, SVG teroptimasi), membuang EXIF; uji SETUP-22 lulus
  - Bergantung: SETUP-22, SETUP-13
- [x] **SETUP-24** Muat fon Lilita One dan Plus Jakarta Sans lewat `expo-font` saat splash
  - Rujukan: AGENTS.md 10.2, 19.5; DEP-04
  - Selesai bila: layar pertama tampil setelah fon siap; uji `falls back to the system font when loading fails` pada hook `useAppFonts` lulus
  - Bergantung: DOC-03, SETUP-15
- [x] **SETUP-25** Susun `_layout.tsx` akar dengan urutan provider
  - Rujukan: AGENTS.md 6, 7.2, 9.8
  - Selesai bila: `src/app/_layout.tsx` membungkus SafeAreaProvider, ThemeProvider, DeviceSettingsProvider, dan Error Boundary; tanpa logika bisnis di berkas rute
  - Bergantung: UI-03, UI-05, SETUP-24
- [x] **SETUP-26** Pasang Error Boundary akar dengan layar "Ups, ada yang salah"
  - Rujukan: AGENTS.md 9.8, 10.8; PRD 8.10; N11
  - Selesai bila: uji `shows the fallback screen when a child throws` lulus; tombol "Coba Lagi" dan "Balik ke Home" dari `copy.ts`
  - Bergantung: UI-02, UI-39, SETUP-10
- [x] **SETUP-27** Buang gaya global dan komponen UI template
  - Rujukan: AGENTS.md 9.2 (tanpa gaya global), 9.7
  - Selesai bila: `src/global.css`, `src/components/ui`, `themed-text.tsx`, `themed-view.tsx` diganti komponen Kuvka atau dihapus; tidak ada string UI di berkas rute
  - Bergantung: UI-07, UI-08
- [x] **SETUP-28** Rapikan README.md sebagai panduan pengembang berbahasa Inggris
  - Rujukan: AGENTS.md 9.7, 2 aturan 8, 14
  - Selesai bila: README.md memuat prasyarat, perintah, variabel lingkungan, peta folder, dan tautan ke TASK.md; lolos `/stop-slop`
  - Bergantung: SETUP-19, SETUP-20

### Tahap 2: Tema dan Fondasi UI (UI)

- [x] **UI-01** Konsolidasikan token ke `src/theme/tokens.ts` dari `src/constants/theme.ts`
  - Rujukan: AGENTS.md 10.2; A1
  - Selesai bila: semua token tabel 10.2 ada; uji `exposes every token from the design table` lulus; tidak ada heksadesimal di luar berkas token
  - Bergantung: SETUP-09
- [x] **UI-02** Satukan `copyFlow.ts` dan `copyStates.ts` menjadi `copy.ts` pusat
  - Rujukan: AGENTS.md 5, 9.7; PRD 10; `/bahasa-inti`, `/humanizer-id`, `/stop-slop`
  - Selesai bila: semua teks tabel bagian 5 ada dengan kunci bahasa Inggris; uji `keeps at most two English terms per sentence` dan `uses hyphen for suffixed English words` lulus
  - Bergantung: SETUP-09
- [x] **UI-03** Buat `ThemeProvider` dengan konteks Lite Mode
  - Rujukan: AGENTS.md 19.4, 10.7, 6
  - Selesai bila: provider menyediakan token dan `isLiteMode`; uji `enables lite mode on low memory device` dan `lets the user override auto detection` lulus
  - Bergantung: UI-01, UI-04, UI-05
- [x] **UI-04** Implementasikan deteksi Lite Mode
  - Rujukan: AGENTS.md 19.4
  - Selesai bila: fungsi murni `shouldEnableLiteMode` (memori 3 GB atau kurang, tahun kelas 2018 atau lebih lama, reduce motion) diuji pada tiga kasus; membaca `expo-device` dan `AccessibilityInfo`
  - Bergantung: SETUP-15, SETUP-09
- [x] **UI-05** Buat `DeviceSettingsProvider` dengan AsyncStorage
  - Rujukan: AGENTS.md 10.7; `src/constants/app/deviceSettings.ts`; P3
  - Selesai bila: empat pengaturan dimuat sekali saat aplikasi dibuka; uji `falls back to defaults when storage throws` lulus
  - Bergantung: SETUP-15, UI-01
- [x] **UI-06** Buat hook `useReducedMotion` dan `usePressScale`
  - Rujukan: AGENTS.md 10.3, 19.3; `src/constants/motion`
  - Selesai bila: gerak mati saat reduce motion atau Lite Mode; uji `returns no animation in lite mode`
  - Bergantung: UI-03
- [x] **UI-07** Buat komponen `Text` bertipografi token dengan `maxFontSizeMultiplier` 1,3
  - Rujukan: AGENTS.md 9.8, 10.2, 10.9
  - Selesai bila: varian display, body, caption, question, option; uji `caps font scaling at 1.3`
  - Bergantung: UI-01, SETUP-24
- [x] **UI-08** Buat `ScreenContainer` dengan area aman dan varian hero
  - Rujukan: AGENTS.md 9.8, 10.4, 10.6
  - Selesai bila: varian `default` (pink-50) dan `hero` (pink-200); uji `renders hero variant with blobs`
  - Bergantung: UI-01, UI-37
- [x] **UI-09** Buat `Button` utama (pil, bayangan padat 5 px)
  - Rujukan: AGENTS.md 10.5, 10.2; 01, 02, 03
  - Selesai bila: keadaan bawaan, ditekan, fokus, memuat, nonaktif; uji `ignores second press while loading`; bayangan dari satu `View` tanpa animasi
  - Bergantung: UI-07, UI-06, UI-32
- [x] **UI-10** Buat varian `Button` sekunder dan putih di atas hero
  - Rujukan: AGENTS.md 10.5, 10.6
  - Selesai bila: garis tepi 2 px pink-300 latar cream; varian putih untuk hero; teks plum-900
  - Bergantung: UI-09
- [x] **UI-11** Buat `TextButton` dan `IconButton`
  - Rujukan: AGENTS.md 10.5
  - Selesai bila: target sentuh minimal 48 dp; `accessibilityRole` dan `accessibilityLabel` wajib lewat tipe; uji `requires an accessibility label`
  - Bergantung: UI-07, UI-30
- [x] **UI-12** Buat `AnswerCard` dengan enam keadaan
  - Rujukan: AGENTS.md 10.5; M1; `componentSizes.ts`
  - Selesai bila: uji per keadaan `default`, `selected`, `correct`, `incorrect`, `disabled`, `loading`; terpilih seketika saat disentuh; lencana A sampai D
  - Bergantung: UI-07, UI-06, UI-30
- [x] **UI-13** Buat varian `AnswerCard` Study Case
  - Rujukan: AGENTS.md 10.9; S1, S3, S4
  - Selesai bila: tinggi mengikuti isi, teks sampai 3 baris, centang kanan atas, lencana 32 px; uji `grows with long option text`
  - Bergantung: UI-12
- [x] **UI-14** Buat `ThisOrThatCard` dan cip "or"
  - Rujukan: AGENTS.md 10.5, 10.9; M6, S7
  - Selesai bila: dua kartu bertumpuk radius 28, tinggi minimal 120 (150 pada Study Case); uji `renders two cards with or chip`
  - Bergantung: UI-12
- [x] **UI-15** Buat `ModeCard` untuk pemilih mode
  - Rujukan: AGENTS.md 10.5, 4.10; 02, 04
  - Selesai bila: 140 x 160 dengan shape buddy, nama mode, syarat peserta; uji `shows player requirement label`
  - Bergantung: UI-34, UI-07
- [x] **UI-16** Buat `SegmentedControl` dengan penanda geser
  - Rujukan: AGENTS.md 10.5, 4.10; 04, N6
  - Selesai bila: tinggi 44; opsi nonaktif didukung; penanda bergerak via `transform`; uji `skips disabled options`
  - Bergantung: UI-06, UI-07
- [x] **UI-17** Buat `Switch` pil 52 x 32
  - Rujukan: AGENTS.md 10.5; 04 (Lock Room), P3
  - Selesai bila: area sentuh 48 dp; `accessibilityRole="switch"`; uji `toggles on press`
  - Bergantung: UI-06
- [x] **UI-18** Buat `PlayerSlot` dengan avatar inisial dan slot kosong
  - Rujukan: AGENTS.md 10.5, 7.6; 03
  - Selesai bila: avatar 64 px warna palet; slot kosong bergaris putus dengan ikon tambah; uji `renders initials from display name`
  - Bergantung: UI-07, UI-19, UI-30
- [x] **UI-19** Buat `Chip` (BOT, Host, Ready, tim, kategori)
  - Rujukan: AGENTS.md 10.5, 4.11; 03
  - Selesai bila: tinggi 24; warna per jenis (BOT periwinkle, Team A butter, Team B lavender, Ready mint); teks plum-900
  - Bergantung: UI-07
- [x] **UI-20** Buat `Lives` (ikon hati 20 px)
  - Rujukan: AGENTS.md 10.5, 4.6; M2
  - Selesai bila: hati terisi pink-500 dan kosong pink-200; uji `renders filled and empty hearts`
  - Bergantung: UI-30
- [x] **UI-21** Buat `StepIndicator` (Step 1/2)
  - Rujukan: AGENTS.md 10.5, 4.13; M5, S5
  - Selesai bila: dua pil 32 x 6; teks dari `copy.ts`; uji `marks the active step`
  - Bergantung: UI-07
- [x] **UI-22** Buat `ComparisonCard` ("Pilihan kamu" dan "Tebakan {nama}")
  - Rujukan: AGENTS.md 10.5, 10.9, 4.13; M5, S6
  - Selesai bila: berdampingan dan bertumpuk; ikon hati saat match; uji `stacks cards for long answers`
  - Bergantung: UI-07, UI-30
- [x] **UI-23** Buat `CanvasFrame`, `ColorButton`, `BrushButton`, `ReactionButton`
  - Rujukan: AGENTS.md 10.5, 4.14; M7, S8
  - Selesai bila: enam warna goresan, dua ukuran kuas, tiga reaksi; cincin 3 px pink-500 pada terpilih; uji `marks the selected color`
  - Bergantung: UI-11, UI-07
- [x] **UI-24** Buat `ArcadeHud` (pil tembus pandang)
  - Rujukan: AGENTS.md 10.5, 19.7; M8
  - Selesai bila: skor, combo, waktu; latar cream opasitas 85%; uji `throttles score display` (paling sering 4 kali per detik)
  - Bergantung: UI-07
- [x] **UI-25** Buat `TimerBar` dengan satu animasi `scaleX`
  - Rujukan: AGENTS.md 10.3, 19.3; M1; `choreography`
  - Selesai bila: durasi dari `deadline_ms`, warna `warning` di bawah 3 detik; uji `computes remaining time from server offset`
  - Bergantung: UI-06
- [x] **UI-26** Buat hook `useCountdown`
  - Rujukan: AGENTS.md 7.1, 19.3; W4, S2
  - Selesai bila: uji `ticks once per second` dan `clears the timer on unmount` dengan fake timers
  - Bergantung: SETUP-09
- [x] **UI-27** Buat `BottomSheet`
  - Rujukan: AGENTS.md 10.4, 10.8; 04, N10
  - Selesai bila: buka dan tutup via `transform`; tombol kembali Android menutup; uji `closes on back press`
  - Bergantung: UI-06, UI-07
- [x] **UI-28** Buat `ConfirmDialog`
  - Rujukan: AGENTS.md 10.8; N10, W7, W8
  - Selesai bila: aksi aman jadi tombol utama, aksi permanen putih bergaris danger; `role="alert"`; uji `renders the safe action as primary`
  - Bergantung: UI-27, UI-09, UI-10
- [x] **UI-29** Buat `Toast` dan `Banner` yang dapat ditutup
  - Rujukan: AGENTS.md 10.8; N4, N7, N8, S2
  - Selesai bila: varian butter, periwinkle, danger; `role="status"` atau `role="alert"`; uji `dismisses on close press`
  - Bergantung: UI-07, UI-11
- [x] **UI-30** Buat set ikon antarmuka `react-native-svg`
  - Rujukan: AGENTS.md 18.3, 7.9; A1
  - Selesai bila: `src/components/Icon/` memuat centang, silang, hati, tambah, kembali, menu, salin, bagikan, tutup, undo, hapus, kunci; uji `renders every icon name`
  - Bergantung: SETUP-15
- [x] **UI-31** Buat `TextField` dengan penghitung karakter dan keadaan galat
  - Rujukan: AGENTS.md 10.8, 10.7; 02, P2, N12
  - Selesai bila: garis tepi danger dan pesan di bawah kolom; uji `shows counter and error at 21 characters`
  - Bergantung: UI-07
- [x] **UI-32** Buat `LoadingDots`
  - Rujukan: AGENTS.md 10.5, 10.4; N1
  - Selesai bila: tiga titik beranimasi, dipakai tombol memuat; statis di Lite Mode
  - Bergantung: UI-06
- [x] **UI-33** Buat `SpeechBubble`
  - Rujukan: AGENTS.md 10.6; 03
  - Selesai bila: teks dari `copy.ts` ("Nunggu pasangan kamu join…"); uji `renders text`
  - Bergantung: UI-07

### Maskot, Shape Buddies, dan Efek (UI)

- [x] **UI-34** Buat 8 shape buddies `react-native-svg`
  - Rujukan: AGENTS.md 10.6 (pemetaan tetap); A2
  - Selesai bila: satu komponen per mode dengan warna palet tetap; uji `uses at most 8 elements per buddy` dan `maps each mode to its color`
  - Bergantung: SETUP-15, UI-01
- [x] **UI-35** Buat avatar Bot
  - Rujukan: AGENTS.md 10.6, 4.11; 03
  - Selesai bila: `BotAvatar` kotak membulat periwinkle berantena; uji `renders the antenna`
  - Bergantung: UI-34
- [x] **UI-36** Buat badan dasar maskot Kuvi
  - Rujukan: AGENTS.md 10.6; A2
  - Selesai bila: kucing pink-300, pipi pink-500, pita butter-300, tanpa garis tepi dan gradien; uji `stays within 30 elements`
  - Bergantung: UI-34
- [x] **UI-37** Buat blob latar layar hero
  - Rujukan: AGENTS.md 10.6; 01, W4, 05
  - Selesai bila: 2 sampai 3 `View` ber-`borderRadius` bernada pink tanpa berkas gambar; statis di Lite Mode
  - Bergantung: UI-01
- [x] **UI-38** Buat pose Kuvi "menyapa" dan "senang"
  - Rujukan: AGENTS.md 10.6; 01, 05, A2
  - Selesai bila: mata, alis, mulut, dan tangan berubah per pose; uji `renders the greeting pose`
  - Bergantung: UI-36
- [x] **UI-39** Buat pose Kuvi "berpikir", "kaget lembut", dan "tidur"
  - Rujukan: AGENTS.md 10.6; N1, N3, N9, N11
  - Selesai bila: tiga komponen pose; uji `renders each pose`
  - Bergantung: UI-36
- [x] **UI-40** Buat maskot Kavi
  - Rujukan: AGENTS.md 10.6; A2, 03, 05
  - Selesai bila: periwinkle dengan hati di perut; uji `renders alongside Kuvi`
  - Bergantung: UI-36
- [x] **UI-41** Tambahkan gerak maskot yang mengikuti Lite Mode dan Pengaturan
  - Rujukan: AGENTS.md 10.6, 19.4, 10.7
  - Selesai bila: kedip dan ayun jeda minimal 3 detik; diam saat Lite Mode atau Maskot bergerak Off; uji `stays still in lite mode`
  - Bergantung: UI-38, UI-05
- [x] **UI-42** Buat `Confetti` 24 partikel
  - Rujukan: AGENTS.md 10.1, 19.2, 19.4; 05, M6
  - Selesai bila: paling banyak 24 partikel; tidak dirender di Lite Mode; uji `renders nothing in lite mode`
  - Bergantung: UI-06
- [x] **UI-43** Buat `ScreenHeader` (kembali, judul, menu)
  - Rujukan: AGENTS.md 10.6; 06, P1, P3
  - Selesai bila: target sentuh 48 dp; `accessibilityLabel` dari `copy.ts`
  - Bergantung: UI-11
- [x] **UI-44** Buat `StatBox` tiga kolom dan `InfoCard` lavender
  - Rujukan: AGENTS.md 10.6, 10.7; P1
  - Selesai bila: Match, Win, Kekompakan tampil; uji `renders three stats`
  - Bergantung: UI-07
- [x] **UI-45** Buat banner waktu baca "Baca dulu ya" dengan hitung mundur melingkar
  - Rujukan: AGENTS.md 10.9, 4.16; S2
  - Selesai bila: periwinkle-300, opsi redup 50%; uji `hides the timer bar until read time ends`
  - Bergantung: UI-29, UI-26
- [x] **UI-46** Jaga batas SVG per layar lewat unit test
  - Rujukan: AGENTS.md 19.2, 19.6
  - Selesai bila: uji `keeps svg components per screen at 12 or fewer` pada komposisi login dan lobi
  - Bergantung: UI-39, UI-30
- [x] **UI-47** Tambahkan efek suara Web Audio berbeda tiap fungsi tombol dan komponen interaktif
  - Rujukan: AGENTS.md 10.5
  - Selesai bila: `src/utils/soundEffects.ts` mensintesis profil suara berbeda (`tap`, `primary`, `select`, `toggle`, `success`, `back`, `danger`) tanpa berkas eksternal; terpasang di `Button`, `IconButton`, `AnswerCard`, `ModeCard`, `Switch`, `SegmentedControl`, `ThisOrThatCard`, `ConfirmDialog`; `soundEffects.test.ts` lulus
  - Bergantung: UI-09, UI-11, UI-12, UI-16, UI-17, UI-28

### Dokumen dan Aset (DOC)

- [x] **DOC-01** Buat `ASSETS.md` dengan tabel Needed dan Installed
  - Rujukan: AGENTS.md 18.2, 18.3; DEP-06
  - Selesai bila: berbahasa Inggris dengan kolom sesuai 18.2; memuat kebutuhan fon, ikon, splash, bendera, ilustrasi beserta ukuran dan format
  - Bergantung: SETUP-28
- [x] **DOC-02** Catat kebutuhan gambar bendera, soal, dan ilustrasi untuk R2
  - Rujukan: AGENTS.md 18.3, 7.11; DEP-03, DEP-06
  - Selesai bila: tabel Needed memuat `flags/{iso}.svg`, `questions/{slug}.webp`, `illustrations/{nama}.webp` tanpa mengunduh apa pun
  - Bergantung: DOC-01
- [x] **DOC-03** Pasang fon di `assets/fonts/` setelah pemilik menyediakannya
  - Rujukan: DEP-04; AGENTS.md 18.3
  - Selesai bila: tiga `.ttf` (Plus Jakarta Sans 500 dan 700, Lilita One 400) ada dan tercatat di `ASSETS.md`; fon sistem tebal sebagai cadangan sampai itu
  - Bergantung: DEP-04, DOC-01
- [!] **DOC-04** Pasang ikon aplikasi dan splash dari `assets/brand`
  - Diblokir: menunggu aset ikon dan splash dari pemilik produk (DEP-05).
  - Rujukan: DEP-05; AGENTS.md 18.3 (PNG, 200 KB)
  - Selesai bila: `icon.png`, `adaptive-icon.png`, `splash.png` terpakai di `app.config.ts` dan tercatat di `ASSETS.md`
  - Bergantung: DEP-05, SETUP-16
- [!] **DOC-05** Siapkan `docs/design-reference/` untuk tangkapan layar acuan
  - Diblokir: menunggu tangkapan layar acuan dari pemilik produk (DEP-08).
  - Rujukan: DEP-08; AGENTS.md 10.6
  - Selesai bila: folder ada dengan catatan bahwa acuan hanya untuk suasana dan tidak ditiru
  - Bergantung: DEP-08
- [x] **DOC-06** Rekonsiliasi peta layar PRD (51 layar) dengan kanvas (50 layar)
  - Rujukan: PRD 11; `kuvka-design/template.html`
  - Selesai bila: tabel di `docs/` mencocokkan tiap kode layar ke berkas kanvas dan menjelaskan satu selisih; layar yang belum ada ditandai untuk OQ-09
  - Bergantung: -
- [!] **DOC-07** Konfirmasi OQ-01: aturan W1 sampai W9 masuk AGENTS.md?
  - Diblokir: menunggu keputusan pemilik produk (OQ-01).
  - Rujukan: PRD 15 OQ-01
  - Selesai bila: jawaban pemilik tercatat; sampai itu, tugas W1 sampai W9 bersumber dari PRD dan kanvas
  - Bergantung: -
- [!] **DOC-08** Konfirmasi OQ-02: kartu "Pasang Kuvka di HP" pada P3 dihapus?
  - Diblokir: menunggu keputusan pemilik produk (OQ-02).
  - Rujukan: PRD 15 OQ-02; P3
  - Selesai bila: jawaban tercatat; kartu tidak dibangun tanpa persetujuan
  - Bergantung: -
- [!] **DOC-09** Konfirmasi OQ-09: layar yang belum ada di kanvas dirancang dahulu atau diusulkan?
  - Diblokir: menunggu keputusan pemilik produk (OQ-09).
  - Rujukan: PRD 15 OQ-09, 11
  - Selesai bila: jawaban tercatat; tugas layar hasil ronde baru bergantung padanya
  - Bergantung: DOC-06
- [!] **DOC-10** Konfirmasi OQ-10: PRD menjadi pengecualian bahasa Indonesia kedua?
  - Diblokir: menunggu keputusan pemilik produk (OQ-10).
  - Rujukan: PRD 15 OQ-10; AGENTS.md 9.7
  - Selesai bila: jawaban tercatat; `fileNaming.test.ts` dan aturan bahasa disesuaikan bila perlu
  - Bergantung: SETUP-14
- [x] **DOC-11** Tegaskan kewajiban memperbarui TASK.md di AGENTS.md dan PRD.md
  - Rujukan: permintaan pemilik; AGENTS.md 16, 17; PRD 16
  - Selesai bila: kedua dokumen memuat aturan mencentang task, menambah temuan baru, dan mencatat tanggal di TASK.md setiap selesai mengerjakan task; lolos `/bahasa-inti` dan `/stop-slop`
  - Bergantung: -
- [!] **DOC-12** Daftarkan tautan Kebijakan Privasi dan Ketentuan Main sebagai placeholder
  - Diblokir: menunggu teks Kebijakan Privasi dan Ketentuan Main dari pemilik produk (DEP-07); status menunggu sudah dicatat di `ASSETS.md`.
  - Rujukan: DEP-07; W2
  - Selesai bila: tautan yang dibaca W2 terdaftar di `copy.ts` atau konfigurasi; status menunggu teks pemilik tercatat di `ASSETS.md`
  - Bergantung: DEP-07, UI-02, DOC-01
- [x] **DOC-13** Buat dokumen matriks Unit Test, Integration Test, dan Stress Test dalam format `.xlsx`
  - Catatan: disetujui langsung oleh pemilik produk pada 2026-12-01 (pengecualian sementara terhadap AGENTS.md bagian 11 dan skill bahasa yang tidak tersedia); status eksekusi masih `NOT_RUN` karena `node_modules` belum terpasang di workspace.
  - Rujukan: AGENTS.md 8, 11, 19; seluruh 122 berkas uji di `src/`, `supabase/`, dan `scripts/`
  - Selesai bila: `docs/testing-documentation.xlsx` memuat sheet `Summary`, `Unit Test` (250 kasus), `Integration Test` (30 skenario), dan `Stress Test` (16 skenario) lengkap dengan expected output PASS dan FAIL serta dropdown status
  - Bergantung: -

---

## Tahap 3 dan 4: Basis Data, RLS, Seed, Autentikasi, Navigasi

Membangun skema Supabase lengkap beserta RLS, penjagaan bank soal, dan seed, lalu autentikasi Google, sesi terenkripsi, tautan undangan, dan navigasi expo-router. Semua pekerjaan basis data lewat MCP Supabase (AGENTS.md 2.1). Kode yang sudah ada: `src/constants/app/{env,storageKeys,security,pagination,routes}.ts` dan `src/copy/*.ts`.

### Prasyarat dan proyek (DB)

- [x] **DB-01** Konfirmasi DEP-01: proyek `kuvka-dev` dan `kuvka-prod` dibuat dan MCP Supabase terhubung
  - Rujukan: DEP-01, AGENTS.md 7.5, 12
  - Selesai bila: `list_projects` menampilkan kedua proyek (region Singapore); URL dan kunci publishable `kuvka-dev` tercatat di `.env` lokal tanpa masuk repositori
  - Bergantung: DEP-01

- [x] **DB-02** Buat `.env.example` dan hubungkan `readPublicEnv` ke nama variabel final
  - Rujukan: AGENTS.md 12, 13; NFR-PRIV-01
  - Selesai bila: `.env.example` memuat empat nama `EXPO_PUBLIC_*` tanpa nilai; `readPublicEnv throws when a variable is missing` lulus; `.env` masuk `.gitignore`
  - Bergantung: DB-01

- [x] **DB-03** Tulis konvensi migrasi dan cek penamaan berkas SQL
  - Rujukan: AGENTS.md 7.5, 9.3, 9.7
  - Selesai bila: `fileNaming.test.ts` memeriksa pola `<stempel_waktu>_<kata_kerja>_<objek>.sql` di `supabase/migrations/` dan gagal pada nama tidak sesuai
  - Bergantung: SETUP-01

### Skema (DB)

- [x] **DB-04** Migrasi tabel `profiles` dan `categories`
  - Rujukan: AGENTS.md 7.4, 7.10
  - Selesai bila: `profiles` (`id` = `auth.users.id`, `display_name`, `avatar_color`, `created_at`) dan `categories` (`slug` unik, `name`, `mode_group` dengan check `KEYED|PARTNER|PREFERENCE|DRAW`) ada; RLS aktif; diterapkan ke `kuvka-dev` lewat MCP
  - Bergantung: DB-01, DB-03

- [x] **DB-05** Migrasi tabel `questions` dan `choices`
  - Rujukan: AGENTS.md 7.4, 7.10, 4.16
  - Selesai bila: kolom `style`, `context`, `text`, `image_path`, `difficulty`, `is_active` (bawaan `false`) dan `position` (1 sampai 4), `is_correct` (bawaan `false`) ada; unik (`question_id`, `position`); RLS aktif tanpa policy klien
  - Bergantung: DB-04

- [x] **DB-06** Tambah check constraint panjang dan nilai pada `questions` dan `choices`
  - Rujukan: AGENTS.md 7.10, 4.12, 4.16; CR-06
  - Selesai bila: `text` tidak kosong; `questions.text` paling banyak 90 (`QUICK`) atau 140 (`STUDY_CASE`); `context` paling banyak 240 dan kosong pada `QUICK`; `choices.text` paling banyak 90; `difficulty` dibatasi `EASY|MEDIUM|HARD`
  - Bergantung: DB-05

- [x] **DB-07** Tambah indeks unik parsial kunci jawaban tunggal pada `choices`
  - Rujukan: AGENTS.md 7.10; CR-06
  - Selesai bila: indeks unik pada `choices(question_id)` dengan syarat `is_correct = true` ada; sisipan kunci kedua pada soal yang sama ditolak
  - Bergantung: DB-05

- [x] **DB-08** Migrasi tabel `rooms`
  - Rujukan: AGENTS.md 7.4, 4.8, 4.10
  - Selesai bila: semua kolom 7.4 ada (termasuk `question_style`, `answers_open_at`, `deadline_at`, `question_ids` jsonb, `seed`); `code` unik; check pada `status`, `mode`, `lives`, `bot_level`; RLS aktif
  - Bergantung: DB-04

- [x] **DB-09** Migrasi tabel `room_players`
  - Rujukan: AGENTS.md 7.4, 4.11
  - Selesai bila: unik (`room_id`, `user_id`); check tepat satu dari `user_id` dan `bot_name` terisi; kolom `team`, `score`, `lives`, `is_ready`, `last_seen_at`, `joined_at` ada; RLS aktif
  - Bergantung: DB-08

- [x] **DB-10** Migrasi tabel `answers`
  - Rujukan: AGENTS.md 7.4, 8
  - Selesai bila: unik (`room_id`, `round_no`, `player_id`, `kind`); check `choice_id` terisi pada `ANSWER` dan `GUESS` serta `value` terisi pada `SCORE`; FK soal/opsi `on delete restrict`; RLS aktif tanpa policy klien
  - Bergantung: DB-09, DB-05

- [x] **DB-11** Migrasi tabel `drawings`
  - Rujukan: AGENTS.md 7.4, 4.14
  - Selesai bila: unik (`room_id`, `round_no`, `player_id`); `strokes` jsonb, `reaction` dengan check tiga nilai; FK `prompt_id` `on delete restrict`; RLS aktif
  - Bergantung: DB-09, DB-05

- [x] **DB-12** Migrasi indeks kinerja dan kursor
  - Rujukan: AGENTS.md 9.6, 9.9
  - Selesai bila: indeks `questions(category_id, is_active)`, `rooms(code)`, `rooms(status, created_at)`, `room_players(room_id)`, `room_players(user_id, joined_at desc, id desc)`, `answers(room_id, round_no)`, `drawings(player_id, created_at desc, id desc)` ada; advisor kinerja bersih
  - Bergantung: DB-09, DB-10, DB-11

- [x] **DB-13** Migrasi tabel pencatat batas laju `join_room`
  - Rujukan: AGENTS.md 13; FR-ROOM-08, NFR-SEC-01
  - Selesai bila: tabel kecil (pemain, waktu) beserta indeks ada, RLS aktif tanpa policy klien, dan siap dipakai `join_room` (10 percobaan per menit)
  - Bergantung: DB-09

### RLS dan keamanan (DB)

- [x] **DB-14** Buat fungsi `is_room_member(room_id)` ber-`security definer`
  - Rujukan: AGENTS.md 7.5, 13
  - Selesai bila: `search_path` kosong, memeriksa `auth.uid()`, komentar `--` satu baris; hanya anggota room mengembalikan `true`
  - Bergantung: DB-09

- [x] **DB-15** Tulis policy `select` untuk `profiles` dan `categories`
  - Rujukan: AGENTS.md 7.5; NFR-PRIV-01
  - Selesai bila: pemain membaca profilnya sendiri dan profil teman satu room; `categories` terbaca semua yang login; tanpa policy `insert/update/delete` untuk `authenticated`
  - Bergantung: DB-14

- [x] **DB-16** Tulis policy `select` untuk `rooms`, `room_players`, `drawings`
  - Rujukan: AGENTS.md 7.5
  - Selesai bila: hanya `is_room_member` yang lolos; tidak ada policy tulis; `questions`, `choices`, `answers` tanpa policy klien sama sekali
  - Bergantung: DB-14

- [x] **DB-17** Tulis policy `realtime.messages` untuk channel `room:{room_id}` dan `room:{room_id}:team:{team}`
  - Rujukan: AGENTS.md 7.7, 4.13
  - Selesai bila: hanya anggota room yang dapat berlangganan; channel pasangan hanya untuk anggota tim terkait; diperiksa lewat advisor
  - Bergantung: DB-14, DB-09

- [x] **DB-18** Buat trigger `auth.users` yang menyisipkan baris `profiles`
  - Rujukan: AGENTS.md 7.6 butir 3; FR-AUTH-01
  - Selesai bila: `display_name` berisi nama depan akun Google dipotong 20 karakter, `avatar_color` bawaan dari palet; foto profil tidak diambil
  - Bergantung: DB-04

- [x] **DB-19** Jalankan advisor keamanan dan kinerja setelah blok skema dan RLS
  - Rujukan: AGENTS.md 7.5, 16
  - Selesai bila: `get_advisors` (security dan performance) tidak menyisakan temuan pada tabel DB-04 sampai DB-13; hasil dicatat di laporan tugas
  - Bergantung: DB-12, DB-15, DB-16, DB-17

- [x] **DB-20** Buat tipe `src/types/database.ts` lewat MCP
  - Rujukan: AGENTS.md 7.5
  - Selesai bila: berkas hasil `generate_typescript_types` ada, tidak disunting tangan, `npm run typecheck` lulus
  - Bergantung: DB-19, SETUP-01

### Penjagaan bank soal (DB)

- [x] **DB-21** Buat fungsi `list_playable_question_ids`
  - Rujukan: AGENTS.md 7.10, 9.5; CR-02, CR-06
  - Selesai bila: satu query memilih soal aktif dengan jumlah opsi sesuai kategori, tepat satu kunci pada `KEYED`, `{subject}` pada `PARTNER`; tanpa `order by random()`; O(k) di komentar
  - Bergantung: DB-07, DB-06

- [x] **DB-22** Perluas `list_playable_question_ids` untuk Study Case dan tema `DRAW`
  - Rujukan: AGENTS.md 7.10, 4.16, 4.14
  - Selesai bila: Study Case butuh `context` terisi dan batas opsi 30 sampai 90; tema `DRAW` tanpa opsi dengan panjang 24 (Quick) atau 90 (Study Case)
  - Bergantung: DB-21

- [x] **DB-23** Buat view `question_health`
  - Rujukan: AGENTS.md 7.10; CR-06
  - Selesai bila: soal tidak layak main tampil beserta kolom alasan; view tidak terbaca klien
  - Bergantung: DB-22

- [x] **DB-24** Tulis unit test kontrak data soal yang dicerminkan di `@game`
  - Rujukan: AGENTS.md 7.10, 11, 4.16
  - Selesai bila: `isPlayableQuestion rejects an option longer than 24 chars on a quick question` dan kasus Study Case, `{subject}`, serta kunci ganda lulus
  - Bergantung: GAME-01

### Seed `questions.sql`

- [x] **DB-25** Tulis kerangka `supabase/seed/questions.sql` dengan guard "hanya kategori kosong"
  - Rujukan: AGENTS.md 4.12; CR-01, CR-06
  - Selesai bila: sisip 9 kategori (`general-knowledge`, `guess-the-country`, `relationship`, `partner-family`, `daily-vibes`, `date-travel`, `draw-animals`, `draw-plants`, `draw-objects`); tiap blok seed melewati kategori yang sudah punya soal
  - Bergantung: DB-06, DB-07

- [x] **DB-26** Seed General Knowledge Quick (30 soal, 10 per kesulitan)
  - Rujukan: AGENTS.md 4.12; CR-01, CR-02, CR-05
  - Selesai bila: 30 soal Quick, opsi pertama kunci, konteks Indonesia, tanpa fakta berubah; lolos `/bahasa-inti`, `/humanizer-id`, `/stop-slop`
  - Bergantung: DB-25

- [x] **DB-27** Seed General Knowledge Study Case (30 soal: Daily Life, Money Smart, Work & Study, Health Basics)
  - Rujukan: AGENTS.md 4.16; CR-01, CR-02, CR-04
  - Selesai bila: 30 soal dibagi rata tiga kesulitan, kunci dapat dihitung, Health Basics tanpa diagnosis atau dosis; panjang sesuai 4.16
  - Bergantung: DB-25

- [x] **DB-28** Seed Guess the Country Quick (30 soal: bendera, ibu kota, benua)
  - Rujukan: AGENTS.md 4.12; CR-01, CR-02
  - Selesai bila: 30 soal dibagi rata tiga kesulitan; soal bendera memakai `image_path` `flags/{iso}.svg` tanpa pasangan bendera mirip
  - Bergantung: DB-25, DEP-06

- [x] **DB-29** Seed Guess the Country Study Case (30 soal)
  - Rujukan: AGENTS.md 4.16; CR-01, CR-02
  - Selesai bila: 30 cerita situasi perjalanan atau geografi dengan kunci dapat dibuktikan; kesulitan rata
  - Bergantung: DB-25

- [x] **DB-30** Seed Relationship (60 soal, min. 30 Study Case)
  - Rujukan: AGENTS.md 4.4, 4.13, 4.16; CR-01, CR-03, CR-04
  - Selesai bila: semua memuat `{subject}` di pertanyaan, empat opsi sama layaknya, tanpa kunci dan tanpa `difficulty`, lima tema Study Case pasangan tercakup
  - Bergantung: DB-25, DEP-10

- [x] **DB-31** Seed Partner's Family (60 soal, min. 30 Study Case)
  - Rujukan: AGENTS.md 4.4, 4.16; CR-01, CR-03, CR-04
  - Selesai bila: topik keluarga netral, tanpa asumsi gender, status, atau agama; `{subject}` ada
  - Bergantung: DB-25, DEP-10

- [x] **DB-32** Seed Daily Vibes (60 soal dua opsi, min. 30 Study Case)
  - Rujukan: AGENTS.md 4.5, 4.16; CR-01, CR-03
  - Selesai bila: tiap soal tepat 2 opsi; Study Case memuat judul pendek dan penjelasan paling banyak 3 baris
  - Bergantung: DB-25

- [x] **DB-33** Seed Date & Travel (60 soal dua opsi, min. 30 Study Case)
  - Rujukan: AGENTS.md 4.5, 4.16; CR-01, CR-03
  - Selesai bila: sama dengan DB-32 untuk tema kencan dan perjalanan
  - Bergantung: DB-25

- [x] **DB-34** Seed tema Doodle Date Animals (60 tema, min. 30 adegan)
  - Rujukan: AGENTS.md 4.14, 4.16; CR-01
  - Selesai bila: tanpa opsi; Quick paling panjang 24 karakter, adegan paling panjang 90; benda konkret yang mudah digambar
  - Bergantung: DB-25

- [x] **DB-35** Seed tema Doodle Date Plants (60 tema, min. 30 adegan)
  - Rujukan: AGENTS.md 4.14, 4.16; CR-01
  - Selesai bila: sama dengan DB-34
  - Bergantung: DB-25

- [x] **DB-36** Seed tema Doodle Date Objects (60 tema, min. 30 adegan)
  - Rujukan: AGENTS.md 4.14, 4.16; CR-01
  - Selesai bila: sama dengan DB-34
  - Bergantung: DB-25

- [x] **DB-37** Terapkan seed ke `kuvka-dev` dan periksa `question_health`
  - Rujukan: AGENTS.md 4.12, 7.10; CR-01, CR-06
  - Selesai bila: `question_health` kosong; hitung soal aktif per kategori memenuhi minimal 60 dengan separuh Study Case; seed dijalankan dua kali tanpa menggandakan baris
  - Bergantung: DB-26, DB-27, DB-28, DB-29, DB-30, DB-31, DB-32, DB-33, DB-34, DB-35, DB-36, DB-23

- [ ] **DB-38** Tinjau bank soal oleh pemilik produk (DEP-10)
  - Rujukan: DEP-10, PRD 12 (risiko soal pasangan)
  - Selesai bila: pemilik menyetujui atau menyunting soal Study Case pasangan; soal aktif diset `is_active = true`
  - Bergantung: DB-37, DEP-10

- [x] **DB-39** Konfirmasi OQ-08: angka awal (waktu baca 6 detik, peluang Study Case 60%) dicatat sebagai konstanta
  - Rujukan: OQ-08, AGENTS.md 4.16
  - Selesai bila: nilai terdokumentasi di `ASSETS.md`/README dan dibaca dari `@game`, tidak ditulis di SQL seed
  - Bergantung: GAME-01

- [ ] **DB-40** Terapkan migrasi dan seed ke `kuvka-prod` setelah lulus di dev
  - Rujukan: AGENTS.md 12, 15 tahap 15
  - Selesai bila: `list_migrations` kedua proyek identik; advisor `kuvka-prod` bersih
  - Bergantung: DB-37, DB-19

- [x] **DB-41** Filter `list_playable_question_ids` dan `get_room_state` berdasarkan mode (`p_mode`)
  - Rujukan: AGENTS.md 4.10, 7.10; PRD 8.4
  - Selesai bila: soal mode `KEYED` tidak pernah terpilih untuk `KNOW_YOUR_PARTNER`, `HEART_TO_HEART`, `THIS_OR_THAT`, `DOODLE_DATE`, atau `ARCADE_RUSH` saat `category_id` null; Edge Function `game-engine` meneruskan `p_mode` dan ter-deploy
  - Bergantung: DB-22

### Autentikasi dan sesi (AUTH)

- [!] **AUTH-01** Konfirmasi DEP-02: penyedia Google aktif
  - Diblokir: alur Google OAuth PKCE sudah terpasang di `authService.ts` dan `src/app/login.tsx`; tinggal aktivasi Google Client ID & Secret di Supabase Dashboard (DEP-02).
  - Rujukan: DEP-02, AGENTS.md 7.6
  - Selesai bila: client ID web dan Android terbit, penyedia Google aktif di Supabase `kuvka-dev`, `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` terisi
  - Bergantung: DEP-02, DB-01

- [ ] **AUTH-02** Konfirmasi OQ-01: layar W1, W2, W3, W6, W7, W8, W9 dimasukkan ke `AGENTS.md`
  - Rujukan: OQ-01, OQ-09
  - Selesai bila: pemilik memutuskan; keputusan dicatat; AUTH-14 dan AUTH-15 mengikutinya
  - Bergantung: -

- [x] **AUTH-03** Pasang dan konfigurasi `expo-secure-store` dan `@react-native-async-storage/async-storage`
  - Rujukan: AGENTS.md 6, 7.6
  - Selesai bila: dependensi dari tabel stack terpasang lewat `npx expo install`; tanpa dependensi lain
  - Bergantung: SETUP-01

- [x] **AUTH-04** Buat adaptor penyimpanan sesi terenkripsi
  - Rujukan: AGENTS.md 7.6 butir 4; `SECURE_STORE_KEYS`
  - Selesai bila: `encryptedStorage encrypts values and keeps the key in secure store` dan `returns null when decryption fails` lulus; token tidak pernah masuk log
  - Bergantung: AUTH-03

- [x] **AUTH-05** Buat `src/services/supabaseClient.ts`
  - Rujukan: AGENTS.md 7.2, 7.7, 19.5
  - Selesai bila: satu klien, satu koneksi WebSocket, `persistSession` memakai adaptor AUTH-04; hanya URL dan kunci publishable; `supabaseClient reads config from readPublicEnv` lulus
  - Bergantung: AUTH-04, DB-02, DB-20

- [x] **AUTH-06** Buat `AppError` dan pemetaan kode galat server ke `copy.ts`
  - Rujukan: AGENTS.md 9.7, 9.8; `ROOM_FULL`, `ROOM_LOCKED`, `RATE_LIMITED`
  - Selesai bila: `toAppError maps a Supabase error to a coded AppError` dan `unknown code falls back to SERVER_ERROR` lulus
  - Bergantung: AUTH-05

- [x] **AUTH-07** Pasang login Google native dan buat `authService.signInWithGoogle`
  - Rujukan: FR-AUTH-01, AGENTS.md 7.6 butir 1 dan 2
  - Selesai bila: ID token ditukar lewat `signInWithIdToken`; `signInWithGoogle exchanges the id token for a session` dan `maps a cancelled login to LOGIN_CANCELLED` lulus; pemanggilan diverifikasi lewat `search_docs`
  - Bergantung: AUTH-01, AUTH-05, AUTH-06

- [x] **AUTH-08** Buat `useSessionStore` (Zustand)
  - Rujukan: FR-AUTH-02, AGENTS.md 6, 9.8
  - Selesai bila: status `restoring|signedOut|signedIn`, aksi `restore`, `signIn`, `signOut`; `useSessionStore restores a stored session on start` lulus; dibaca lewat selector
  - Bergantung: AUTH-07

- [x] **AUTH-09** Buat `authService.signOut` dan bersihkan sesi lokal
  - Rujukan: FR-AUTH-06, AGENTS.md 7.6
  - Selesai bila: `signOut clears the secure store and resets the session store` lulus; layar Login tampil sesudahnya
  - Bergantung: AUTH-08

- [x] **AUTH-10** Baca profil sesudah login lewat `profileService.getOwnProfile`
  - Rujukan: FR-AUTH-01, NFR-PRIV-01
  - Selesai bila: nama tampilan dan `avatar_color` masuk store; kolom disebut eksplisit tanpa `select *`; `getOwnProfile selects named columns only` lulus
  - Bergantung: AUTH-08, DB-18

### Navigasi dan layar

- [x] **AUTH-11** Susun struktur expo-router di `src/app` sesuai `ROUTE_PATHS`
  - Rujukan: AGENTS.md 7.3, 9.8; PRD 11
  - Selesai bila: berkas rute untuk 24 nama rute ada (layar kosong dulu); `routes.test.ts` memastikan setiap `ROUTE_PATHS` punya berkas rute; layar template Expo (`explore.tsx`) dihapus
  - Bergantung: SETUP-01

- [x] **AUTH-12** Buat penjaga rute berdasarkan status sesi
  - Rujukan: FR-AUTH-02, FR-AUTH-05; AGENTS.md 7.6
  - Selesai bila: `resolveEntryRoute returns Loading while restoring`, `Login when signed out`, `Home when signed in and consented` lulus; fungsi murni di `@utils`
  - Bergantung: AUTH-08, AUTH-11

- [x] **AUTH-13** Sambungkan `_layout.tsx` akar dengan Error Boundary, penjaga rute, dan layar Loading
  - Rujukan: AGENTS.md 9.8, 10.8; N1, N11
  - Selesai bila: Error Boundary menampilkan "Ups, ada yang salah" dari `copy.ts`; layar muat pertama tampil "Lagi nyiapin game kamu…"
  - Bergantung: AUTH-12, UI-01

- [x] **AUTH-14** Bangun layar Login (01)
  - Rujukan: FR-AUTH-01; layar 01; AGENTS.md 10.4, 10.6
  - Selesai bila: hero `pink-200`, Kuvi menyapa, satu tombol utama "Masuk dengan Google" dengan keadaan memuat dan aksesibilitas; `LoginScreen calls signInWithGoogle on press` dan `blocks a second tap while loading` lulus; skill desain dimuat
  - Bergantung: AUTH-07, AUTH-13, UI-01

- [x] **AUTH-15** Bangun layar Login gagal (N2)
  - Rujukan: FR-AUTH-03; layar N2; AGENTS.md 10.8
  - Selesai bila: Kuvi kaget lembut, teks "Login-nya belum berhasil", tombol "Coba Masuk Lagi" memanggil login ulang; `LoginFailedState renders the retry action` lulus
  - Bergantung: AUTH-14

- [x] **AUTH-16** Bangun layar Memuat/Server lagi bangun (N1) untuk pemulihan sesi
  - Rujukan: FR-AUTH-02; layar N1; AGENTS.md 10.8
  - Selesai bila: Kuvi berpikir dan bilah memuat tampil selama status `restoring`; berpindah otomatis ke Home atau Login
  - Bergantung: AUTH-12, UI-01

- [x] **AUTH-17** Bangun layar Onboarding (W1)
  - Rujukan: FR-AUTH-04; layar W1; OQ-01
  - Selesai bila: tiga slide dengan "Lewati"; flag tersimpan di AsyncStorage sehingga tampil sekali; `onboarding is shown only on first login` lulus
  - Bergantung: AUTH-02, AUTH-08, UI-01

- [ ] **AUTH-18** Konfirmasi DEP-07: Kebijakan Privasi dan Ketentuan Main tersedia
  - Rujukan: DEP-07, FR-AUTH-05
  - Selesai bila: tautan atau teks final tersedia dan dicatat di `copy.ts`; pemilik menyetujui
  - Bergantung: DEP-07

- [x] **AUTH-19** Bangun layar Persetujuan privasi (W2)
  - Rujukan: FR-AUTH-05, NFR-PRIV-01; layar W2
  - Selesai bila: pemain baru tidak dapat ke Home sebelum setuju; menolak menutup sesi; persetujuan tersimpan; `declining consent signs the player out` lulus
  - Bergantung: AUTH-18, AUTH-09, AUTH-17

- [x] **AUTH-20** Tambah aksi "Keluar" ke Profil dan Pengaturan
  - Rujukan: FR-AUTH-06; layar P1, P3
  - Selesai bila: tombol memanggil `signOut` dan memakai dialog konfirmasi; sesi lokal terhapus
  - Bergantung: AUTH-09, PROF-01

### Tautan undangan

- [x] **AUTH-21** Parse dan validasi tautan `kuvka://r/{code}`
  - Rujukan: FR-ROOM-05; AGENTS.md 4.1, 7.6, 13
  - Selesai bila: `parseInviteLink accepts a valid code`, `rejects wrong length or forbidden characters`, `ignores extra parameters` lulus; memakai `ROOM_CODE_PATTERN`
  - Bergantung: SETUP-01

- [x] **AUTH-22** Konfigurasi skema `kuvka` dan intent filter Android di `app.json`
  - Rujukan: AGENTS.md 7.6, 6
  - Selesai bila: skema `kuvka` dan host `r` terdaftar; orientasi tegak; tanpa dependensi baru selain `expo-linking`
  - Bergantung: AUTH-21

- [x] **AUTH-23** Simpan tautan tertunda saat belum login
  - Rujukan: AGENTS.md 4.1, 7.6
  - Selesai bila: `pendingInvite is stored when signed out and consumed after login` lulus; kode tertunda hilang setelah dipakai atau setelah masuk
  - Bergantung: AUTH-21, AUTH-08

- [x] **AUTH-24** Hubungkan tautan masuk ke navigasi room
  - Rujukan: AGENTS.md 4.1, 7.6
  - Selesai bila: tautan valid membuka rute `Lobby` bila sudah login dan menuju Login lebih dulu bila belum; kode tidak sah memunculkan pesan "Room nggak ketemu, cek lagi kodenya"
  - Bergantung: AUTH-23, AUTH-12, ROOM-01

### Layar lintas-guna navigasi

- [x] **AUTH-25** Bangun layar Luring (N3) dengan NetInfo
  - Rujukan: AGENTS.md 9.8, 10.8; layar N3
  - Selesai bila: Kuvi tidur, "Kamu lagi offline", "Coba Lagi"; pulih otomatis saat daring; `useNetworkStatus reports offline then online` lulus
  - Bergantung: AUTH-13, UI-01

- [x] **AUTH-26** Bangun layar Galat server (N11)
  - Rujukan: AGENTS.md 10.8; layar N11
  - Selesai bila: "Ups, ada yang salah", tombol "Coba Lagi" dan "Balik ke Home", kode galat kecil di bawah
  - Bergantung: AUTH-13, AUTH-06

- [x] **AUTH-27** Tangani tombol kembali Android dan transisi layar sesuai Lite Mode
  - Rujukan: AGENTS.md 9.8, 19.4; `screenTransitions.ts`
  - Selesai bila: transisi memakai preset yang ada dan mati pada Lite Mode; dialog keluar muncul di layar permainan; `resolveTransition returns none in lite mode` lulus
  - Bergantung: AUTH-11, A11Y-01

### Lintas

- [ ] **AUTH-28** Konfirmasi OQ-05: warna avatar, getar, hapus akun dipertahankan
  - Rujukan: OQ-05, FR-PROF-02, FR-PROF-06
  - Selesai bila: keputusan dicatat; task PROF terkait mengikuti
  - Bergantung: -

- [x] **AUTH-29** Periksa ulang DB dan AUTH terhadap definisi selesai
  - Rujukan: AGENTS.md 16
  - Selesai bila: `npm run lint`, `npm run typecheck`, `npm test` lulus; advisor Supabase bersih; tanpa `console.log`, `any`, atau gaya inline
  - Bergantung: DB-20, AUTH-24, AUTH-26

---

## Tahap 5 dan 6: Modul @game, Room, Lobi, Realtime

Membangun logika gim murni di `@game` (tahap 5), lalu RPC room, service, store, hook Realtime, dan layar Beranda, Lobi, Room Settings (tahap 6). Konstanta sudah ada di `supabase/functions/_shared/game/*.ts` (modeRules, roomSettings, roomStatus, scoring, survival, tagTeam, partnerRules, arcade, doodle, bots, limits, questionStyle, realtimeEvents, errorCodes, validation, questionBank). Task di bawah hanya logika yang belum ada atau penyambungan.

### Fondasi @game

- [x] **GAME-01** Pasang alias `@game` di `tsconfig.json` dan pastikan Babel/Metro membacanya
  - Rujukan: AGENTS.md 7.1, 7.2
  - Selesai bila: `import { MODE_RULES } from '@game/modeRules'` lolos `npm run typecheck`; `aliasGame.test.ts` memuat satu simbol lewat alias dan lulus
  - Bergantung: SETUP-01

- [x] **GAME-02** Migrasi `gameConstants.test.ts` dari `node:assert` ke Jest
  - Rujukan: AGENTS.md 11
  - Selesai bila: berkas memakai `describe/it/expect`, `npm test` menjalankannya, tanpa impor `node:assert`
  - Bergantung: SETUP-01

- [x] **GAME-03** Tulis uji pemurnian modul `@game` (tanpa impor React, Supabase, Deno)
  - Rujukan: AGENTS.md 7.1, 7.2
  - Selesai bila: `gamePurity.test.ts` memindai impor semua berkas di folder `_shared/game` dan gagal bila ada paket terlarang
  - Bergantung: GAME-02

- [x] **GAME-04** Tulis tipe `GameStrategy` dan kontrak `pickResponders`, `scoreRound`, `isFinished`
  - Rujukan: AGENTS.md 7.3
  - Selesai bila: `gameStrategy.ts` mengekspor tipe `RoundContext`, `RoundResult`, `GameStrategy`; `getStrategy(mode)` mengembalikan strategi tiap `GAME_MODES` dan `getStrategy covers every mode` lulus
  - Bergantung: GAME-02

### validateSettings

- [x] **GAME-05** Tulis `validateSettings` untuk mode, kategori, dan Rounds
  - Rujukan: FR-LOBBY-04, AGENTS.md 4.10
  - Selesai bila: `rejects a category that does not belong to the mode` dan `rejects rounds outside the mode options` lulus; mengembalikan `GameErrorCode`
  - Bergantung: GAME-02

- [x] **GAME-06** Perluas `validateSettings` untuk waktu (Answer Time, Round Time, Study Case)
  - Rujukan: AGENTS.md 4.10, 4.16
  - Selesai bila: `accepts Study Case answer times 20 30 45` dan `rejects Round Time on a quiz mode` lulus
  - Bergantung: GAME-05

- [x] **GAME-07** Perluas `validateSettings` untuk Lives, Bots, Bot Level, Difficulty, Question Style
  - Rujukan: AGENTS.md 4.10, 4.11
  - Selesai bila: `rejects bots on a partner mode` dan `rejects lives outside 1 3 5` lulus
  - Bergantung: GAME-06

- [x] **GAME-08** Tulis `normalizeSettings` yang mengembalikan pengaturan tak berlaku ke bawaan
  - Rujukan: AGENTS.md 4.10 (aturan penerapan)
  - Selesai bila: `resets inapplicable settings to defaults when mode changes` lulus; memakai `SETTINGS_BY_MODE`
  - Bergantung: GAME-07

- [x] **GAME-09** Tulis `canStartGame` (peserta, Ready, jumlah soal) dengan daftar alasan
  - Rujukan: FR-LOBBY-02, AGENTS.md 4.10, 4.1
  - Selesai bila: `returns every unmet reason` dan `allows start when all humans are ready` lulus; alasan berupa kode enum untuk N5
  - Bergantung: GAME-07

- [x] **GAME-10** Tulis `teamsFor` untuk pembentukan tim 2, 3, 4 peserta termasuk bot
  - Rujukan: AGENTS.md 4.2, 4.11
  - Selesai bila: `forms two teams with four players` dan `plays solo with three players` lulus
  - Bergantung: GAME-02

### Strategi mode

- [x] **GAME-11** Implementasikan `speedBattleMode` (pickResponders, scoreRound, isFinished)
  - Rujukan: FR-MODE-01, AGENTS.md 4.3
  - Selesai bila: `scores a correct answer by remaining time` dan `sums team score with four players` lulus
  - Bergantung: GAME-04

- [x] **GAME-12** Implementasikan penentu pemenang dan hasil seri Speed Battle
  - Rujukan: FR-GAME-09, AGENTS.md 4.3
  - Selesai bila: `returns a draw on equal totals` lulus; kunci "Seri nih!" dipetakan lewat `copy.ts`
  - Bergantung: GAME-11

- [x] **GAME-13** Implementasikan `survivalMode` memakai `survival.ts`
  - Rujukan: FR-MODE-02, AGENTS.md 4.6
  - Selesai bila: `finishes when one player is left` dan `ranks by lives then score when all out in the same round` lulus
  - Bergantung: GAME-04

- [x] **GAME-14** Implementasikan `tagTeamMode` memakai `tagTeam.ts`
  - Rujukan: FR-MODE-03, AGENTS.md 4.7
  - Selesai bila: `rejects an answer from the waiting partner` dan `alternates responders each round` lulus
  - Bergantung: GAME-04

- [x] **GAME-15** Implementasikan `matchMode` dengan `subjectRule` ALTERNATE (Know Your Partner)
  - Rujukan: FR-MODE-04, AGENTS.md 4.4, 7.3
  - Selesai bila: `awards 100 to both on a matching guess` dan `alternates the subject each round` lulus
  - Bergantung: GAME-04

- [x] **GAME-16** Perluas `matchMode` untuk `subjectRule` BOTH (Heart to Heart) beserta Perfect Sync
  - Rujukan: FR-MODE-05, AGENTS.md 4.13
  - Selesai bila: `grants perfect sync bonus when both guess right` dan `counts a guess on an empty answer as wrong` lulus
  - Bergantung: GAME-15

- [x] **GAME-17** Perluas `matchMode` untuk `subjectRule` NONE (This or That) dan persentase kekompakan
  - Rujukan: FR-MODE-07, AGENTS.md 4.5
  - Selesai bila: `computes compatibility percent from matches` lulus; tanpa bonus kecepatan
  - Bergantung: GAME-15

- [x] **GAME-18** Tulis `filterPartnerDetail` agar rincian Heart to Heart hanya untuk pasangan terkait
  - Rujukan: FR-MODE-06, AGENTS.md 4.13, 7.7
  - Selesai bila: `hides detail from the other team` lulus; memakai `isDetailPrivate`
  - Bergantung: GAME-16

- [x] **GAME-19** Implementasikan `doodleMode` (tanpa skor, tanpa pemenang)
  - Rujukan: FR-MODE-08, AGENTS.md 4.14
  - Selesai bila: `returns no score and no winner` dan `finishes after the last round` lulus
  - Bergantung: GAME-04

- [x] **GAME-20** Implementasikan `arcadeMode` (skor ronde dari `SCORE`, penjumlahan, tim)
  - Rujukan: FR-MODE-09, AGENTS.md 4.15
  - Selesai bila: `sums round scores across rounds` dan `clamps a negative round score to zero` lulus
  - Bergantung: GAME-04

### Bot dan pemilihan soal

- [x] **GAME-21** Tulis `simulateBotAnswer(question, level, rng)`
  - Rujukan: FR-BOT-03, AGENTS.md 4.11
  - Selesai bila: `botSimulator.test.ts` memuat `returns the same answer for the same seed` dan `elapsed stays inside the level range`
  - Bergantung: GAME-02

- [x] **GAME-22** Tambahkan uji distribusi peluang benar bot tiap level dengan seed tetap
  - Rujukan: AGENTS.md 4.11, 19.6
  - Selesai bila: `hits roughly 50 70 90 percent over 1000 seeds` lulus dalam toleransi 5 poin
  - Bergantung: GAME-21

- [x] **GAME-23** Terapkan waktu baca Study Case pada `simulateBotAnswer`
  - Rujukan: AGENTS.md 4.16
  - Selesai bila: `bot answers only after the read time` lulus
  - Bergantung: GAME-21

- [x] **GAME-24** Tulis `simulateBotScore(level, seconds, rng)` untuk Arcade Rush
  - Rujukan: AGENTS.md 4.15
  - Selesai bila: `stays in 40 to 55 percent for Easy` dan sama untuk Normal dan Hard lulus
  - Bergantung: GAME-21

- [x] **GAME-25** Tulis `pickQuestionIds` pengambil contoh acak O(k) dengan `rng`
  - Rujukan: AGENTS.md 9.5, 7.10
  - Selesai bila: `returns distinct ids` dan `never exceeds the pool` lulus; tanpa `order by random()`
  - Bergantung: GAME-02

- [x] **GAME-26** Tulis `planRounds` yang menetapkan gaya soal tiap ronde (Quick, Study Case, Mixed 60%)
  - Rujukan: FR-CASE-01, AGENTS.md 4.16
  - Selesai bila: `follows the 60 percent Study Case chance on Mixed` lulus dengan rng tetap
  - Bergantung: GAME-25

- [x] **GAME-27** Tulis `isPlayableQuestion` (batas panjang, jumlah opsi, satu kunci, `{subject}`)
  - Rujukan: AGENTS.md 7.10, 4.16
  - Selesai bila: `skips a Study Case without context` dan `skips a keyed question with two correct options` lulus
  - Bergantung: GAME-02

### Payload, goresan, arcade

- [x] **GAME-28** Tulis uji `roundPayload.test.ts` untuk batas 1 KB Quick dan 2 KB Study Case
  - Rujukan: NFR payload, AGENTS.md 19.6
  - Selesai bila: payload soal dan opsi terpanjang tidak melampaui batas via `isPayloadWithinLimit`
  - Bergantung: GAME-04

- [x] **GAME-29** Tulis `buildRoundStartedPayload` yang membuang kunci jawaban
  - Rujukan: FR-GAME-05, AGENTS.md 7.5, 7.7
  - Selesai bila: `contains no is_correct field` lulus; memuat `answers_open_ms`, `deadline_ms`, `bot_lock_ms`
  - Bergantung: GAME-28

- [x] **GAME-30** Tulis `strokeValidator` (struktur, rentang 0 sampai 1000, warna, kuas)
  - Rujukan: AGENTS.md 4.14, 19.6
  - Selesai bila: `strokeValidator.test.ts` memuat `rejects a coordinate above 1000` dan `rejects an unknown color`
  - Bergantung: GAME-02

- [x] **GAME-31** Perluas `strokeValidator` untuk batas 300 goresan, 4000 titik, 24 KB
  - Rujukan: AGENTS.md 4.14
  - Selesai bila: `rejects 301 strokes`, `rejects 4001 points`, `rejects a payload over 24 KB` lulus
  - Bergantung: GAME-30

- [x] **GAME-32** Tulis `heartCatchRules.ts` (urutan benda dari seed, nilai, combo, pengali)
  - Rujukan: FR-MODE-09, AGENTS.md 4.15, 19.7
  - Selesai bila: `heartCatchRules.test.ts` memuat `spawns the same sequence for a fixed seed` dan `raises the multiplier every 5 catches up to 3x`
  - Bergantung: GAME-02

- [x] **GAME-33** Tulis `isArcadeScoreAllowed` untuk batas skor per detik dan masa tenggang 2 detik
  - Rujukan: AGENTS.md 4.15, 8
  - Selesai bila: `rejects a score above max per second` dan `accepts a submit within the 2 second grace` lulus
  - Bergantung: GAME-32

### Tahap 6: RPC room

- [x] **ROOM-01** Tulis migrasi `create_room` dengan kode 6 karakter dan pembersihan room lama
  - Rujukan: FR-ROOM-01, AGENTS.md 4.1, 7.8
  - Selesai bila: migrasi diterapkan ke `kuvka-dev` via MCP; pemanggil menjadi host; room tak selesai berumur lebih dari 2 jam dihapus; advisor bersih
  - Bergantung: DB-01, tabel `rooms` dan `room_players` dari prefix DB

- [x] **ROOM-02** Tulis `generateRoomCode` murni di `@game` dan unit test alfabet
  - Rujukan: AGENTS.md 4.1
  - Selesai bila: `never emits 0 O 1 I` dan `always returns six characters` lulus
  - Bergantung: GAME-02

- [x] **ROOM-03** Tulis migrasi `join_room(code)` dengan `for update` dan batas 4 pemain
  - Rujukan: FR-ROOM-02, FR-ROOM-03, AGENTS.md 8
  - Selesai bila: penguncian baris `rooms` sebelum hitung; galat `ROOM_FULL`, `ROOM_LOCKED`, `ROOM_STARTED`, `ROOM_NOT_FOUND`; advisor bersih
  - Bergantung: ROOM-01

- [x] **ROOM-04** Tambahkan batas laju 10 percobaan per menit pada `join_room`
  - Rujukan: FR-ROOM-08, AGENTS.md 13
  - Selesai bila: tabel catatan percobaan dan galat `RATE_LIMITED` ada; jendela memakai `RATE_LIMIT_WINDOW_MS`
  - Bergantung: ROOM-03

- [x] **ROOM-05** Terapkan penggantian bot terakhir saat manusia bergabung ke room penuh
  - Rujukan: AGENTS.md 4.11
  - Selesai bila: manusia menggantikan bot yang ditambahkan paling akhir dalam transaksi `join_room`
  - Bergantung: ROOM-03

- [x] **ROOM-06** Tulis migrasi `leave_room` dan `kick_player` dengan pemindahan host
  - Rujukan: FR-ROOM-07, FR-LOBBY-06, AGENTS.md 4.1
  - Selesai bila: host baru adalah `joined_at` paling awal; hanya host dapat `kick_player` (`NOT_HOST`)
  - Bergantung: ROOM-03

- [x] **ROOM-07** Tulis `pickNextHost` murni di `@game`
  - Rujukan: FR-ROOM-07
  - Selesai bila: `picks the earliest joined human` dan `skips bots` lulus
  - Bergantung: GAME-02

- [x] **ROOM-08** Tulis migrasi `select_team` dan `set_ready`
  - Rujukan: FR-LOBBY-01, AGENTS.md 4.2
  - Selesai bila: tim tidak dapat melebihi 2 anggota; hanya status `LOBBY` yang menerima; perubahan menyiarkan `room.state`
  - Bergantung: ROOM-03

- [x] **ROOM-09** Tulis migrasi `add_bot` dan `remove_bot` dengan kunci `rooms` yang sama
  - Rujukan: FR-BOT-01, AGENTS.md 4.11, 8
  - Selesai bila: maksimum 3 bot, nama dari `BOT_NAMES`, selalu Ready, hanya host, ditolak pada mode tanpa bot
  - Bergantung: ROOM-03

- [x] **ROOM-10** Tulis migrasi `heartbeat` dan penandaan `away`
  - Rujukan: AGENTS.md 4.9, 7.7
  - Selesai bila: `last_seen_at` diperbarui; keterhubungan memakai `CONNECTED_THRESHOLD_MS`
  - Bergantung: ROOM-03

- [x] **ROOM-11** Tulis migrasi `get_room_state` dengan paling banyak 2 query
  - Rujukan: FR-NEG-02, AGENTS.md 9.6
  - Selesai bila: satu panggilan mengembalikan pengaturan, pemain, tim, status, ronde aktif; tanpa kunci jawaban; tanpa `select *`
  - Bergantung: ROOM-03

- [x] **ROOM-12** Tulis RLS `realtime.messages` untuk channel `room:{id}` dan `room:{id}:team:{team}`
  - Rujukan: FR-MODE-06, AGENTS.md 7.7, 7.5
  - Selesai bila: non-anggota tidak dapat berlangganan; channel pasangan hanya untuk tim terkait; `is_room_member` dipakai
  - Bergantung: ROOM-03

- [ ] **ROOM-13** Siarkan `room.state` dari fungsi basis data pada transaksi yang sama
  - Rujukan: AGENTS.md 7.7
  - Selesai bila: setiap RPC lobi memanggil satu helper siaran; transaksi gagal tidak mengirim event
  - Bergantung: ROOM-08, ROOM-09

- [x] **ROOM-14** Buat ulang tipe `src/types/database.ts` lewat MCP setelah migrasi room
  - Rujukan: AGENTS.md 7.5
  - Selesai bila: tipe dibuat via `generate_typescript_types`, tidak disunting tangan, `npm run typecheck` lulus
  - Bergantung: ROOM-11

### Service, store, hook

- [x] **ROOM-15** Tulis `AppError` dan `toAppError` untuk pemetaan galat Supabase
  - Rujukan: AGENTS.md 9.8, 7.8
  - Selesai bila: `maps ROOM_FULL to the copy key` dan `falls back to SERVER_ERROR` lulus
  - Bergantung: GAME-02

- [x] **ROOM-16** Tulis `supabaseClient.ts` dengan sesi terenkripsi dan satu koneksi WebSocket
  - Rujukan: AGENTS.md 7.6, 7.7
  - Selesai bila: satu instansi klien diekspor; penyimpanan sesi lewat adaptor `expo-secure-store`; `supabaseClient.test.ts` memeriksa satu instansi
  - Bergantung: DB-02

- [x] **ROOM-17** Tulis `roomService` untuk `create_room`, `join_room`, `leave_room`, `kick_player`
  - Rujukan: AGENTS.md 7.2, 7.3
  - Selesai bila: `maps a ROOM_FULL error to AppError` dan `passes the code to join_room` lulus dengan klien tiruan
  - Bergantung: ROOM-15, ROOM-16

- [x] **ROOM-18** Tambahkan `selectTeam`, `setReady`, `addBot`, `removeBot`, `heartbeat`, `getRoomState` ke `roomService`
  - Rujukan: AGENTS.md 7.8
  - Selesai bila: tiap fungsi memiliki unit test kontrak argumen RPC
  - Bergantung: ROOM-17

- [x] **ROOM-19** Tulis `gameEngineService` untuk aksi `configure`, `start`, `close`, `next`
  - Rujukan: AGENTS.md 7.8
  - Selesai bila: `invokes game-engine with the action name` lulus; galat dipetakan ke `AppError`
  - Bergantung: ROOM-15

- [x] **ROOM-20** Tulis `realtimeService` (subscribe channel privat, broadcast, presence)
  - Rujukan: AGENTS.md 7.7
  - Selesai bila: tidak ada WebSocket mentah; `realtimeService.test.ts` memeriksa `unsubscribe` dipanggil saat tutup
  - Bergantung: ROOM-16

- [x] **ROOM-21** Tulis `useRoomStore` (Zustand) dengan aksi `applySnapshot` dan `applyEvent`
  - Rujukan: AGENTS.md 7.3, 9.8
  - Selesai bila: `ignores an event with an older round_no` dan `replaces state on snapshot` lulus; memakai `isStaleEvent`
  - Bergantung: ROOM-18

- [x] **ROOM-22** Tulis selector `useRoomStore` untuk pemain, tim, dan syarat mulai
  - Rujukan: AGENTS.md 9.8, 19.3
  - Selesai bila: `selectStartChecklist returns unmet reasons` lulus; memakai `canStartGame`
  - Bergantung: ROOM-21, GAME-09

- [x] **ROOM-23** Tulis hook `useRoomChannel` yang menutup channel saat layar ditinggalkan
  - Rujukan: AGENTS.md 7.7, 9.8
  - Selesai bila: `unsubscribes on unmount` dan `subscribes once per room id` lulus
  - Bergantung: ROOM-20, ROOM-21

- [x] **ROOM-24** Tulis penyambungan ulang dengan jeda 1, 2, 4, 8 detik lalu `get_room_state`
  - Rujukan: FR-NEG-02, AGENTS.md 7.7, 19.5
  - Selesai bila: `retries with 1 2 4 8 second backoff` lulus dengan jam palsu; snapshot diambil setelah tersambung
  - Bergantung: ROOM-23

- [x] **ROOM-25** Tambahkan snapshot ulang saat kembali ke latar depan dan saat tenggat lewat 2 detik
  - Rujukan: AGENTS.md 7.7, 19.5
  - Selesai bila: `fetches a snapshot on app foreground` dan `fetches after the deadline plus 2 seconds` lulus
  - Bergantung: ROOM-24

- [x] **ROOM-26** Tulis hook `useHeartbeat` (10 detik, berhenti di latar belakang)
  - Rujukan: AGENTS.md 7.7, 19.5
  - Selesai bila: `sends every 10 seconds` dan `stops in background` lulus
  - Bergantung: ROOM-18

- [x] **ROOM-27** Tulis hook `useCountdown` dari `deadline_ms` dan selisih jam server
  - Rujukan: FR-GAME-03, AGENTS.md 10.3, 19.3
  - Selesai bila: `ignores the device clock` dan `updates once per second` lulus
  - Bergantung: GAME-02

### Layar dan alur

- [x] **ROOM-28** Bangun layar Beranda (02) dengan Buat Room, kolom kode, dan validasi kode
  - Rujukan: FR-ROOM-01, FR-ROOM-02, AGENTS.md 10.4; layar 02
  - Selesai bila: `HomeScreen.test.tsx` memuat `disables join for an invalid code`; teks dari `copy.ts`; satu tombol utama
  - Bergantung: ROOM-17, UI-01

- [x] **ROOM-29** Bangun pesan gagal gabung (N12) di bawah kolom kode
  - Rujukan: FR-ROOM-04, FR-ROOM-08, AGENTS.md 10.8; layar N12
  - Selesai bila: `shows the mapped message for each join error` lulus; "Pelan-pelan ya" menahan 1 menit
  - Bergantung: ROOM-28

- [x] **ROOM-30** Bangun layar Lobi (03): kode, 4 slot, Ready, pemilih tim
  - Rujukan: FR-LOBBY-01, FR-ROOM-06, AGENTS.md 10.4; layar 03
  - Selesai bila: `LobbyScreen.test.tsx` memuat `renders four slots` dan `host sees Mulai Game`; memakai `useRoomChannel`
  - Bergantung: ROOM-22, ROOM-23, UI-01

- [x] **ROOM-31** Sambungkan "Salin Kode" dan "Ajak Teman" ke lembar bagikan dengan tautan undangan
  - Rujukan: FR-ROOM-06, FR-ROOM-05, AGENTS.md 7.6
  - Selesai bila: `shares kuvka://r/{code}` lulus; memakai `buildInviteLink`
  - Bergantung: ROOM-30

- [x] **ROOM-32** Bangun daftar periksa "Belum bisa mulai nih" (N5)
  - Rujukan: FR-LOBBY-02, FR-BOT-02; layar N5
  - Selesai bila: `lists each unmet reason and disables the button` lulus
  - Bergantung: ROOM-30, GAME-09

- [x] **ROOM-33** Bangun Room Settings (04) sebagai bottom sheet dengan pemilih mode dan segmented control
  - Rujukan: FR-LOBBY-03, FR-CASE-01, AGENTS.md 4.10; layar 04
  - Selesai bila: `hides inapplicable settings` dan `read-only for non-host` lulus; menyimpan lewat `configure`
  - Bergantung: ROOM-19, GAME-08, UI-01

- [x] **ROOM-34** Tandai pilihan tidak sah di Room Settings (N6) dan nonaktifkan "Simpan"
  - Rujukan: FR-LOBBY-04; layar N6
  - Selesai bila: `locks a mode that does not fit the player count` lulus
  - Bergantung: ROOM-33, GAME-07

- [x] **ROOM-35** Tampilkan spanduk bot keluar dan "Soalnya agak serius" di lobi
  - Rujukan: FR-BOT-02, FR-CASE-04, AGENTS.md 4.10, 4.16
  - Selesai bila: `shows the banner after switching to a no-bot mode` dan `shows the serious note for Study Case on pair modes` lulus
  - Bergantung: ROOM-33

- [x] **ROOM-36** Bangun tombol "Tambah Bot" dan "Keluarkan" untuk host
  - Rujukan: FR-BOT-01, FR-LOBBY-06; layar 03, N5
  - Selesai bila: `hides host actions from guests` lulus; cip BOT tampil
  - Bergantung: ROOM-30, ROOM-18

- [x] **ROOM-37** Sambungkan sakelar Lock Room dan alur menyambung ulang pemain lama
  - Rujukan: FR-LOBBY-05, AGENTS.md 4.10
  - Selesai bila: migrasi `join_room` mengizinkan anggota lama; `Lock Room rejects new players only` lulus pada logika klien
  - Bergantung: ROOM-33, ROOM-03

- [x] **ROOM-38** Sambungkan tautan undangan `kuvka://r/{code}` ke join setelah login
  - Rujukan: FR-ROOM-05, AGENTS.md 7.6
  - Selesai bila: `queues the code until the session exists` dan `ignores extra link params` lulus
  - Bergantung: ROOM-17, AUTH-01

- [x] **ROOM-39** Tangani status "Kamu di-kick dari Room" dan kembali ke Beranda
  - Rujukan: FR-LOBBY-06, AGENTS.md 10.8
  - Selesai bila: `navigates home with the kick message` lulus
  - Bergantung: ROOM-30, ROOM-21

- [x] **ROOM-40** Tambahkan alur "Main Lagi" yang mengembalikan room ke `LOBBY` dengan skor nol
  - Rujukan: FR-LOBBY-08, AGENTS.md 4.1
  - Selesai bila: migrasi `reset_room` hanya untuk host dan status `FINISHED`; `resets scores in the store on LOBBY snapshot` lulus
  - Bergantung: ROOM-21, ROOM-13

- [x] **ROOM-41** Bangun dialog keluar saat bermain dan tombol kembali Android
  - Rujukan: FR-GAME-10, AGENTS.md 9.8; layar W7
  - Selesai bila: `opens confirm on hardware back` lulus; "Lanjut Main" menjadi tombol utama
  - Bergantung: ROOM-30

- [x] **ROOM-42** Bangun lembar "Cara main" per mode dari `MODE_RULES`
  - Rujukan: FR-LOBBY-07, OQ-01; layar W3
  - Selesai bila: `shows player requirement from MODE_RULES` lulus
  - Bergantung: ROOM-33, ROOM-43

- [ ] **ROOM-43** Konfirmasi OQ-01: aturan layar W1 sampai W9 masuk AGENTS.md
  - Rujukan: OQ-01
  - Selesai bila: keputusan pemilik produk tercatat di PRD bagian 15
  - Bergantung: -

- [x] **ROOM-44** Tambahkan indikator presence dan label `away` pada slot pemain
  - Rujukan: AGENTS.md 4.9, 7.7; layar N8
  - Selesai bila: `shows away label when last seen is stale` lulus; presence hanya untuk tampilan
  - Bergantung: ROOM-30, ROOM-26

- [x] **ROOM-45** Tulis anggaran performa lobi (komponen dirender, selector sempit)
  - Rujukan: AGENTS.md 19.2, 19.3
  - Selesai bila: `score change does not rerender slots` lulus; paling banyak 150 komponen
  - Bergantung: ROOM-30

- [x] **ROOM-46** Tambah Multi-Mode Playlist (`mode_queue`) di Room Settings, RPC `advance_next_mode`, tombol "Lanjut: {Mode Berikutnya}" di FinalResult, serta sembunyikan "Tambah Bot" di mode tanpa bot
  - Rujukan: AGENTS.md 4.10, 4.11
  - Selesai bila: migrasi `mode_queue` dan `advance_next_mode` aktif di Supabase; unit test `RoomSettingsSheet`, `LobbyScreen`, dan `FinalResultScreen` lulus
  - Bergantung: ROOM-33, ROOM-40

- [x] **ROOM-47** Percepat pilih Game Mode di Lobi secara optimistik dan pasang dialog konfirmasi keluar pada gestur kembali (Android, iOS, Web)
  - Rujukan: AGENTS.md 9.8, 10.8; layar N10, W7
  - Selesai bila: `handleToggleMode` memperbarui `useRoomStore` seketika + debounce sinkronisasi dengan jeda polling; `useLeaveGuard` mencegat hardware back, `beforeRemove`, dan web `popstate` di Lobi, Countdown, Question, dan RoundResult; `useLeaveGuard.test.ts` lulus
  - Bergantung: ROOM-30, ROOM-46

---

## Tahap 7 sampai 10: Game Engine, Speed Battle, Bot, Mode Lain

Membangun Edge Function `game-engine`, RPC `apply_*` dengan compare-and-set, Speed Battle dari hitung mundur sampai hasil akhir, bot, lalu Survival, Tag Team, dan tiga mode pasangan. Semua pekerjaan basis data lewat MCP Supabase. Kode `@game` yang sudah ada: `scoring.ts`, `survival.ts`, `tagTeam.ts`, `partnerRules.ts`, `bots.ts` (profil dan seed), `arcade.ts` (`mulberry32`, `hashSeed`), `roomStatus.ts`, `realtimeEvents.ts`, `questionStyle.ts`, `modeRules.ts`. Belum ada: antarmuka `GameMode` (strategi), `simulateBotAnswer`, pemilih soal, dan rancangan layar hasil mode (PRD 11). Task `ENG`/`BOT`/`MODE` bergantung pada task skema, RPC lobi, dan channel Realtime dari tahap 3 sampai 6 (prefix DB dan ROOM), yang nomornya mengikuti draf lain. Ketergantungan lintas tahap ditulis sebagai nama prefix bila nomornya belum pasti.

### Strategi mode dan modul @game (ENG)

- [x] **ENG-01** Definisikan antarmuka strategi `GameMode` (`pickResponders`, `scoreRound`, `isFinished`)
  - Rujukan: AGENTS.md 7.3, 4.8
  - Selesai bila: `gameMode.test.ts` memuat uji tipe dan registri `getStrategy(mode)` yang mengembalikan strategi untuk delapan mode atau galat `INVALID_SETTINGS`; berkas di `@game` tanpa impor React, Supabase, atau Deno
  - Bergantung: -

- [x] **ENG-02** Tulis `speedBattleMode` (penjawab semua pemain, skor kecepatan, selesai di ronde terakhir)
  - Rujukan: FR-MODE-01, AGENTS.md 4.3
  - Selesai bila: `speedBattleMode.test.ts` memeriksa `scores a correct answer with the speed formula`, `scores a wrong or empty answer as zero`, dan `sums team score for four players`
  - Bergantung: ENG-01

- [x] **ENG-03** Tulis penentu pemenang dan seri untuk mode berskor
  - Rujukan: FR-GAME-09, AGENTS.md 4.3 butir 7
  - Selesai bila: `rankPlayers.test.ts` memeriksa `returns a draw when top scores are equal` dan `ranks teams by summed score`
  - Bergantung: ENG-02

- [x] **ENG-04** Tulis pemilih soal murni `pickQuestions(ids, count, rng)`
  - Rujukan: AGENTS.md 9.5, 7.10, 4.16
  - Selesai bila: `pickQuestions.test.ts` memeriksa `returns count unique ids`, `is repeatable with the same seed`, dan `fails with NOT_ENOUGH_QUESTIONS when the pool is short`; tanpa `order by random()`
  - Bergantung: ENG-01

- [x] **ENG-05** Tulis `resolveRoundStyle` untuk Quick, Study Case, dan Mixed (peluang 60%)
  - Rujukan: FR-CASE-01, AGENTS.md 4.16, OQ-08
  - Selesai bila: `resolveRoundStyle.test.ts` memeriksa `uses Study Case with 60 percent probability on Mixed` dengan seed tetap dan `applies the default answer time per style`
  - Bergantung: ENG-04, ENG-33

- [x] **ENG-06** Tulis `computeRoundTiming` (`answers_open_ms`, `deadline_ms`, waktu baca 6 detik)
  - Rujukan: FR-CASE-02, AGENTS.md 4.16, 8
  - Selesai bila: `roundTiming.test.ts` memeriksa `adds 6000 ms read time for Study Case only` dan `elapsed counts from answers open`
  - Bergantung: ENG-05

- [x] **ENG-07** Tulis pengacak urutan opsi `shuffleChoices` dengan seed room
  - Rujukan: FR-GAME-01, AGENTS.md 4.3 butir 1
  - Selesai bila: `shuffleChoices.test.ts` memeriksa `gives the same order for the same seed` dan `keeps the correct key mapped to its choice`
  - Bergantung: ENG-04

- [x] **ENG-08** Tulis pembentuk payload `buildRoundStarted` dan `buildRoundClosed` tanpa kunci jawaban
  - Rujukan: FR-GAME-05, NFR-RT-01, AGENTS.md 7.7, 19.6
  - Selesai bila: `roundPayload.test.ts` memeriksa `omits the answer key before close`, `stays under 1 KB for the longest Quick question`, dan `stays under 2 KB for the longest Study Case`
  - Bergantung: ENG-06, ENG-07

### RPC dan Edge Function (ENG)

- [x] **ENG-09** Migrasi RPC `apply_settings` dengan compare-and-set status `LOBBY`
  - Rujukan: FR-LOBBY-03, AGENTS.md 7.8, 8
  - Selesai bila: fungsi `security definer`, `search_path` kosong, hanya `service_role` yang boleh `execute`; diterapkan lewat MCP; advisor tanpa temuan
  - Bergantung: DB-01, DB (tabel `rooms`, `room_players`)

- [x] **ENG-10** Migrasi RPC `apply_round_start` (kunci `rooms`, set `QUESTION`, `answers_open_at`, `deadline_at`, `question_ids`, `seed`, daftar penjawab)
  - Rujukan: FR-GAME-01, FR-GAME-03, AGENTS.md 7.8, 8
  - Selesai bila: tenggat dihitung dari `now()` basis data; pemanggil kedua pada `status` dan `round_no` yang sama memperoleh 0 baris; event `round.started` dikirim dalam transaksi yang sama
  - Bergantung: ENG-09

- [x] **ENG-11** Migrasi RPC `apply_round_result` (compare-and-set, tulis jawaban bot, skor `score = score + delta`, set `REVEAL` atau `FINISHED`)
  - Rujukan: FR-GAME-04, AGENTS.md 8
  - Selesai bila: update memakai `where status = ... and round_no = ... returning`; bot hanya ditulis oleh pemenang CAS; event `round.closed` atau `game.finished` dikirim di transaksi yang sama
  - Bergantung: ENG-10

- [x] **ENG-12** Migrasi RPC `submit_answer` (satu jawaban, tolak sebelum `answers_open_at` dan setelah `deadline_at`, tolak non-penjawab, hitung `elapsed_ms` server)
  - Rujukan: FR-GAME-02, FR-GAME-03, AGENTS.md 8
  - Selesai bila: `on conflict do nothing` pada unik `room_id, round_no, player_id, kind`; mengembalikan `all_answered`; urutan kunci `rooms` lalu `room_players`
  - Bergantung: ENG-10

- [x] **ENG-13** Migrasi `list_playable_question_ids` dan view `question_health`
  - Rujukan: AGENTS.md 7.10, CR-06
  - Selesai bila: satu query memilih soal layak main per kategori, tingkat, dan gaya; soal tidak layak dilewati; advisor tanpa temuan
  - Bergantung: DB (tabel `questions`, `choices`)

- [x] **ENG-14** Rangka Edge Function `game-engine`: routing aksi, pemeriksaan sesi, keanggotaan, hak host
  - Rujukan: AGENTS.md 7.8, 13
  - Selesai bila: `gameEngineRouter.test.ts` memeriksa `rejects an unknown action`, `rejects a non-member`, dan `rejects configure from a non-host with NOT_HOST`; fungsi di-deploy ke `kuvka-dev` lewat MCP
  - Bergantung: ENG-09

- [x] **ENG-15** Implementasikan aksi `configure` dengan `validateSettings`
  - Rujukan: FR-LOBBY-03, FR-LOBBY-04, AGENTS.md 4.10
  - Selesai bila: `configureAction.test.ts` memeriksa `rejects an invalid combination with a code` dan `calls apply_settings once on success`
  - Bergantung: ENG-14

- [x] **ENG-16** Implementasikan aksi `start` (syarat mulai, pilih soal, hitung mundur, `apply_round_start`)
  - Rujukan: FR-LOBBY-02, AGENTS.md 4.1, 4.10
  - Selesai bila: `startAction.test.ts` memeriksa `rejects when a human is not Ready`, `rejects when questions are insufficient`, dan `starts countdown then round one`
  - Bergantung: ENG-04, ENG-08, ENG-10, ENG-14

- [x] **ENG-17** Implementasikan aksi `close` (tolak bila tenggat dan semua-menjawab belum terpenuhi, nilai lewat strategi mode, `apply_round_result`)
  - Rujukan: FR-GAME-04, FR-GAME-06, AGENTS.md 7.8
  - Selesai bila: `closeAction.test.ts` memeriksa `refuses to close before deadline unless all answered` dan `is a no-op when apply_round_result returns zero rows`
  - Bergantung: ENG-02, ENG-11, ENG-14

- [x] **ENG-18** Implementasikan aksi `next` (ronde berikutnya atau tutup pertandingan lewat `isFinished`)
  - Rujukan: AGENTS.md 4.8, 7.8
  - Selesai bila: `nextAction.test.ts` memeriksa `starts the next round after reveal` dan `finishes when isFinished is true`; panggilan ganda aman
  - Bergantung: ENG-17

- [x] **ENG-19** Tulis `gameEngineService` di aplikasi (`configure`, `start`, `close`, `next`) dengan pemetaan galat ke `AppError`
  - Rujukan: AGENTS.md 7.2, 9.8
  - Selesai bila: `gameEngineService.test.ts` dengan klien tiruan memeriksa `maps a server error code to AppError` dan `never calls Supabase from screens`
  - Bergantung: ENG-14

- [x] **ENG-20** Tulis `submitAnswerService` dan tolak ketukan ganda di sisi klien
  - Rujukan: AGENTS.md 9.8, FR-GAME-02
  - Selesai bila: `submitAnswerService.test.ts` memeriksa `returns the all_answered flag` dan `ignores a second call for the same round`
  - Bergantung: ENG-12

### Klien ronde dan layar Speed Battle (ENG)

- [x] **ENG-21** Tulis `useRoomStore` bagian ronde (state ronde, abaikan event `round_no` lama, snapshot saat tenggat lewat 2 detik)
  - Rujukan: NFR-RT-03, AGENTS.md 7.7
  - Selesai bila: `useRoomStore.round.test.ts` memeriksa `ignores an event with an older round_no` dan `requests a snapshot when deadline passes 2s without event`
  - Bergantung: ROOM (channel Realtime dan `get_room_state`)

- [x] **ENG-22** Tulis hook `useServerClock` (selisih jam server dari `server_now_ms`)
  - Rujukan: FR-GAME-03, AGENTS.md 10.3
  - Selesai bila: `useServerClock.test.ts` memeriksa `computes remaining time from deadline_ms and the offset` dan `ignores device clock changes after sync`
  - Bergantung: ENG-21

- [x] **ENG-23** Tulis hook `useRoundTimer` (bilah `scaleX` satu animasi, angka per detik, tutup otomatis saat tenggat)
  - Rujukan: AGENTS.md 19.3, 10.3
  - Selesai bila: `useRoundTimer.test.ts` memeriksa `updates the number once per second` dan `calls close once at deadline`; pembersihan timer saat lepas
  - Bergantung: ENG-22

- [x] **ENG-24** Bangun layar hitung mundur W4 ("Get Ready!", 3, 2, 1, "Go!")
  - Rujukan: AGENTS.md 10.4 layar 5, 10.6, kanvas W4
  - Selesai bila: `CountdownScreen.test.tsx` memeriksa teks dari `copy.ts` dan transisi otomatis ke soal; Lite Mode tanpa animasi; muat skill `high-end-visual-design` dan `design-taste-frontend`
  - Bergantung: ENG-21, UI (token, `PrimaryButton`, hero)

- [x] **ENG-25** Bangun komponen `AnswerCard` lengkap enam keadaan dan lencana A sampai D
  - Rujukan: AGENTS.md 10.5, kanvas M1
  - Selesai bila: `AnswerCard.test.tsx` memeriksa keadaan bawaan, terpilih, benar, belum tepat, nonaktif, dan memuat; target 48 dp; `accessibilityState` terisi
  - Bergantung: UI (token dan Icon)

- [x] **ENG-26** Bangun layar soal Speed Battle M1 (nomor ronde, bilah waktu, soal, opsi, indikator "Locked in!", gambar R2 dengan fallback)
  - Rujukan: FR-GAME-01, FR-GAME-02, FR-NEG-05, kanvas M1
  - Selesai bila: `QuestionScreen.test.tsx` memeriksa `locks the card instantly on tap` dan `shows a plain pink-100 box when the image fails`; tanpa maskot; tombol kembali memicu dialog
  - Bergantung: ENG-23, ENG-25, ENG-20

- [x] **ENG-27** Bangun tata letak soal panjang Study Case (S1): kartu tiga lapis, spanduk "Baca dulu ya", opsi redup selama waktu baca
  - Rujukan: FR-CASE-02, FR-CASE-03, AGENTS.md 10.9, kanvas S1
  - Selesai bila: `StudyCaseQuestion.test.tsx` memeriksa `blocks taps during read time` dan `scrolls the middle area at font scale 1.3`; opsi satu kolom
  - Bergantung: ENG-26

- [x] **ENG-28** Bangun spanduk "Time's Up!" dan keadaan tanpa jawaban N7
  - Rujukan: FR-GAME-07, kanvas N7
  - Selesai bila: `TimesUpBanner.test.tsx` memeriksa teks dari `copy.ts`, jawaban benar ditandai, `role="status"`
  - Bergantung: ENG-26

- [x] **ENG-29** Bangun layar hasil ronde W5 (jawaban benar, tambahan poin, klasemen; kartu bertumpuk untuk jawaban panjang)
  - Rujukan: FR-GAME-08, AGENTS.md 10.9, kanvas W5, S1
  - Selesai bila: `RoundResultScreen.test.tsx` memeriksa `shows plus points and standings` dan `stacks comparison cards for long answers`; lanjut otomatis lewat `next`
  - Bergantung: ENG-21, ENG-25

- [x] **ENG-30** Bangun layar hasil akhir 05 (hero, pemenang, "Seri nih!", confetti 24 partikel, Main Lagi, Balik ke Home)
  - Rujukan: FR-GAME-09, FR-LOBBY-08, AGENTS.md 10.1, 19.2, kanvas 05
  - Selesai bila: `FinalResultScreen.test.tsx` memeriksa `shows Seri nih on equal scores` dan `skips confetti in Lite Mode`
  - Bergantung: ENG-03, ENG-21, A11Y (Lite Mode)

- [x] **ENG-31** Sambungkan "Main Lagi" ke RPC reset room (LOBBY, skor nol) dan layar keluar W7 dengan tombol back Android
  - Rujukan: FR-LOBBY-08, FR-GAME-10, FR-NEG-06, AGENTS.md 9.8, kanvas W7
  - Selesai bila: `useLeaveGuard.test.ts` memeriksa `opens the dialog on back press` dan `makes Lanjut Main the primary button`; aksi permanen memakai gaya `danger`
  - Bergantung: ENG-30, ROOM (RPC `leave_room`)

- [x] **ENG-32** Sambungkan putus koneksi dan pemain away ke alur ronde (N4, N8, akhiri bila manusia terhubung kurang dari batas 30 detik)
  - Rujukan: FR-NEG-02, FR-NEG-03, AGENTS.md 4.9, kanvas N4, N8
  - Selesai bila: `awayRule.test.ts` memeriksa `ends the match after 30s below the human threshold` dan `uses threshold 1 for one human plus bots`
  - Bergantung: ENG-17, ROOM (heartbeat)

### Bot (BOT)

- [x] **BOT-01** Tulis `simulateBotAnswer(question, level, rng)` murni
  - Rujukan: FR-BOT-03, AGENTS.md 4.11
  - Selesai bila: `botSimulator.test.ts` memeriksa `returns a valid choiceId and elapsedMs` dan `is repeatable with the same seed`
  - Bergantung: ENG-01

- [x] **BOT-02** Uji distribusi peluang benar dan waktu jawab per Bot Level
  - Rujukan: FR-BOT-03, AGENTS.md 4.11 tabel
  - Selesai bila: `botSimulator.test.ts` memeriksa `Easy answers correctly about 50 percent over many seeds` (toleransi tetap) dan `elapsed falls within the level fraction range`
  - Bergantung: BOT-01

- [x] **BOT-03** Terapkan penundaan waktu baca pada bot Study Case
  - Rujukan: AGENTS.md 4.16, FR-CASE-02
  - Selesai bila: `botSimulator.test.ts` memeriksa `adds read time before the first possible answer on Study Case`
  - Bergantung: BOT-01, ENG-06

- [x] **BOT-04** Tulis `simulateBotScore(level, seconds, rng)` untuk Arcade Rush
  - Rujukan: AGENTS.md 4.15, 19.6
  - Selesai bila: `botSimulator.test.ts` memeriksa `Normal stays within 55 to 75 percent of the reference score`
  - Bergantung: BOT-01

- [x] **BOT-05** Hitung `bot_lock_ms` per bot tanpa membocorkan pilihan
  - Rujukan: AGENTS.md 4.11, 7.7
  - Selesai bila: `botLock.test.ts` memeriksa `payload has bot_lock_ms and no choice id` dan nilai sama dengan `elapsedMs` simulasi
  - Bergantung: BOT-01, ENG-08

- [x] **BOT-06** Migrasi RPC `add_bot` dan `remove_bot` (host saja, maksimum 3, kunci `rooms`, nama dari daftar tetap)
  - Rujukan: FR-BOT-01, AGENTS.md 4.11, 8
  - Selesai bila: check constraint tepat satu dari `user_id` dan `bot_name`; bot selalu Ready; lock yang sama dengan `join_room`; advisor tanpa temuan
  - Bergantung: DB (tabel `room_players`)

- [x] **BOT-07** Migrasi penggantian bot oleh manusia saat room penuh (bot terakhir ditambahkan keluar) di `join_room`
  - Rujukan: AGENTS.md 4.11
  - Selesai bila: `join_room` menghapus bot dengan `joined_at` terbaru dalam transaksi yang sama; room selalu punya minimal satu manusia
  - Bergantung: BOT-06, ROOM (RPC `join_room`)

- [x] **BOT-08** Sambungkan simulasi bot ke aksi `close` (ditulis oleh `apply_round_result` pemenang CAS saja, `elapsed_ms` simulasi)
  - Rujukan: AGENTS.md 4.11, 8; FR-GAME-06
  - Selesai bila: `closeAction.test.ts` memeriksa `writes bot answers once` dan `still scores bots when all humans answered early`
  - Bergantung: BOT-01, BOT-03, ENG-17

- [x] **BOT-09** Tulis `botService` dan aksi store `addBot`, `removeBot`
  - Rujukan: AGENTS.md 7.2, 4.11
  - Selesai bila: `botService.test.ts` memeriksa `maps ROOM_FULL and NOT_HOST`; store tidak melampaui 3 bot
  - Bergantung: BOT-06

- [x] **BOT-10** Bangun tombol "Tambah Bot", cip "BOT", dan avatar bot berantena di lobi (03)
  - Rujukan: FR-BOT-01, AGENTS.md 10.5, 10.6, kanvas 03
  - Selesai bila: `PlayerSlot.test.tsx` memeriksa `shows BOT chip and no Ready toggle for a bot` dan `hides Tambah Bot for non-host`
  - Bergantung: BOT-09, UI (`PlayerSlot`)

- [x] **BOT-11** Keluarkan semua bot saat host pindah ke mode tanpa bot, dan tampilkan spanduk (N5, N6)
  - Rujukan: FR-BOT-02, AGENTS.md 4.10, kanvas N5, N6
  - Selesai bila: `applySettingsBots.test.ts` memeriksa `removes all bots when the new mode disallows bots`; spanduk "Bot nggak bisa ikut di mode ini" dapat ditutup
  - Bergantung: BOT-06, ENG-15

- [x] **BOT-12** Pisahkan bot dari riwayat dan statistik pemain
  - Rujukan: FR-BOT-04, AGENTS.md 4.11, 7.4
  - Selesai bila: agregasi `get_profile_summary` dan `list_history` hanya membaca `room_players` ber-`user_id`; `historyFilter.test.ts` memeriksa `excludes bot rows`
  - Bergantung: BOT-06, PROF (riwayat)

### Survival dan Tag Team (MODE)

- [x] **MODE-01** Tulis `survivalMode` (penjawab, `scoreRound`, `isFinished`) memakai `survival.ts`
  - Rujukan: FR-MODE-02, AGENTS.md 4.6
  - Selesai bila: `survivalMode.test.ts` memeriksa `loses one life on a wrong or empty answer`, `finishes when one participant remains`, dan `highest score wins when all are out in the same round`
  - Bergantung: ENG-01, ENG-03

- [x] **MODE-02** Sambungkan nyawa ke `apply_round_result` dan tersisihnya peserta (tidak boleh menjawab, tetap menonton)
  - Rujukan: AGENTS.md 4.6, 8
  - Selesai bila: `submit_answer` menolak peserta tanpa nyawa dengan kode galat; `survivalMode.test.ts` memeriksa `eliminated players are removed from responders`
  - Bergantung: MODE-01, ENG-11, ENG-12

- [x] **MODE-03** Bangun layar Survival M2 (baris nyawa hati 20 px, "Yah, kamu out!", "Last One Standing")
  - Rujukan: FR-MODE-02, AGENTS.md 10.5, kanvas M2
  - Selesai bila: `SurvivalScreen.test.tsx` memeriksa `renders lives and the out state` dan `spectator view disables options`
  - Bergantung: MODE-02, ENG-26

- [x] **MODE-04** Bangun waktu baca Survival S2 dan hasil ronde Survival (desain dulu)
  - Rujukan: FR-CASE-02, AGENTS.md 10.9, kanvas S2, PRD 11, OQ-09
  - Selesai bila: usulan susunan hasil ronde Survival ditulis sebagai catatan desain dan disetujui pemilik produk; `SurvivalReveal.test.tsx` memeriksa sisa nyawa dan klasemen
  - Bergantung: MODE-03, ENG-27, ENG-33

- [x] **MODE-05** Tulis `tagTeamMode` (satu penjawab per tim, bergantian, skor tim) memakai `tagTeam.ts`
  - Rujukan: FR-MODE-03, AGENTS.md 4.7
  - Selesai bila: `tagTeamMode.test.ts` memeriksa `alternates the responder each round`, `requires exactly four participants`, dan `rejects an answer from a waiting member`
  - Bergantung: ENG-01, ENG-02

- [x] **MODE-06** Sambungkan penolakan server untuk anggota yang menunggu dan daftar penjawab di `round.started`
  - Rujukan: FR-MODE-03, AGENTS.md 8
  - Selesai bila: `submit_answer` memeriksa daftar penjawab tersimpan; `roundPayload.test.ts` memeriksa `lists responders per team`
  - Bergantung: MODE-05, ENG-12

- [x] **MODE-07** Bangun layar Tag Team M3 dan S3 (label "Giliran kamu!" dan "Giliran pasangan", opsi nonaktif, tombol "Kunci Jawaban")
  - Rujukan: FR-MODE-03, AGENTS.md 10.9, kanvas M3, S3
  - Selesai bila: `TagTeamScreen.test.tsx` memeriksa `disables options with the waiting label` dan `requires Kunci Jawaban before submit`
  - Bergantung: MODE-06, ENG-27

- [x] **MODE-08** Rancang dan bangun hasil ronde dan hasil akhir Tag Team (skor tim A dan B)
  - Rujukan: PRD 11, AGENTS.md 4.7, OQ-09
  - Selesai bila: catatan desain disetujui; `TagTeamResult.test.tsx` memeriksa `shows both team totals` dan `declares the higher team the winner`
  - Bergantung: MODE-07, ENG-33

### Mode pasangan: matchMode (MODE)

- [x] **MODE-09** Tulis `matchMode` dengan `subjectRule` `ALTERNATE`, `BOTH`, `NONE`
  - Rujukan: AGENTS.md 7.3, 4.4, 4.5, 4.13
  - Selesai bila: `matchMode.test.ts` memeriksa `alternates the subject per round`, `scores 100 to both on match`, dan `adds Perfect Sync bonus when both guesses are right`
  - Bergantung: ENG-01

- [x] **MODE-10** Tulis `fillSubjectForViewer` (penanda `{subject}` menjadi "kamu" atau nama pasangan)
  - Rujukan: AGENTS.md 4.4, 4.16, `questionBank.ts`
  - Selesai bila: `fillSubjectForViewer.test.ts` memeriksa `uses kamu for the subject and the name for the partner` termasuk di `context`
  - Bergantung: MODE-09

- [x] **MODE-11** Tulis `pairUpPlayers` (pasangan dari tim lobi, 2 atau 4 manusia) dan aturan privasi rincian
  - Rujukan: FR-MODE-06, AGENTS.md 4.2, 4.13
  - Selesai bila: `pairUp.test.ts` memeriksa `forms one pair for two players` dan `forms Team A and B for four`; `isDetailPrivate` dipakai untuk memilih penerima
  - Bergantung: MODE-09

- [x] **MODE-12** Tulis penghitung persentase kekompakan untuk tiga mode pasangan
  - Rujukan: FR-MODE-07, AGENTS.md 4.5, 4.13
  - Selesai bila: `compatibility.test.ts` memeriksa `This or That uses matches over rounds` dan `Heart to Heart uses correct guesses over guesses`
  - Bergantung: MODE-09

### Know Your Partner (MODE)

- [x] **MODE-13** Migrasi dukungan `ANSWER` subjek dan `GUESS` penebak di `submit_answer` (tolak `GUESS` sebelum `ANSWER` sendiri hanya untuk Heart to Heart)
  - Rujukan: FR-MODE-04, AGENTS.md 7.4, 8
  - Selesai bila: check constraint `choice_id` terisi pada `ANSWER` dan `GUESS`; unik per `kind`; advisor tanpa temuan
  - Bergantung: ENG-12

- [x] **MODE-14** Sambungkan penilaian Know Your Partner di `close` (kecocokan dari pilihan subjek, tanpa bonus kecepatan, tanpa kunci)
  - Rujukan: FR-MODE-04, AGENTS.md 4.4
  - Selesai bila: `knowYourPartner.test.ts` memeriksa `awards 100 to both members when guess equals the subject choice` dan `awards zero on empty`
  - Bergantung: MODE-09, MODE-13, ENG-17

- [x] **MODE-15** Bangun layar Know Your Partner M4 (sudut pandang subjek dan penebak)
  - Rujukan: FR-MODE-04, AGENTS.md 4.4, kanvas M4
  - Selesai bila: `KnowYourPartnerScreen.test.tsx` memeriksa `subject sees kamu and guesser sees the name`; waktu jawab 15 detik
  - Bergantung: MODE-10, MODE-14, ENG-26

- [x] **MODE-16** Bangun S4 soal panjang dan keterangan "Soalnya agak serius" di lobi
  - Rujukan: FR-CASE-03, FR-CASE-04, AGENTS.md 4.16, kanvas S4, 03
  - Selesai bila: `LobbySeriousNote.test.tsx` memeriksa `shows the note for Study Case on partner modes only`
  - Bergantung: MODE-15, ENG-27

- [x] **MODE-17** Rancang dan bangun hasil ronde Know Your Partner ("It's a Match!", "Belum match, coba lagi di next round", kalimat menenangkan)
  - Rujukan: PRD 11, AGENTS.md 4.16, 5, OQ-09
  - Selesai bila: catatan desain disetujui; `PartnerRoundResult.test.tsx` memeriksa `shows a reassuring line on mismatch` dan `shows confetti on match unless Lite Mode`
  - Bergantung: MODE-15, ENG-33

### Heart to Heart (MODE)

- [x] **MODE-18** Tulis `heartToHeartMode` (dua langkah, timer 2 kali Answer Time, langkah 2 terkunci sampai langkah 1)
  - Rujukan: FR-MODE-05, AGENTS.md 4.13, `partnerRules.ts`
  - Selesai bila: `heartToHeartMode.test.ts` memeriksa `blocks step 2 before step 1 is locked`, `scores 100 per correct guess`, dan `adds 50 each for Perfect Sync`
  - Bergantung: MODE-09

- [x] **MODE-19** Migrasi aturan server `GUESS` hanya setelah `ANSWER` sendiri ada pada ronde yang sama
  - Rujukan: FR-MODE-05, AGENTS.md 8
  - Selesai bila: `submit_answer` menolak `GUESS` dengan kode galat; langkah kosong menghasilkan 0 dan tebakan atas jawaban kosong dihitung salah
  - Bergantung: MODE-13

- [x] **MODE-20** Kirim rincian jawaban dan tebakan hanya di channel pasangan `room:{id}:team:{team}`
  - Rujukan: FR-MODE-06, AGENTS.md 7.7, `teamChannel`
  - Selesai bila: `privateDetail.test.ts` memeriksa `sends detail only to the own pair on four players` dan `other pair receives match status and score only`; kebijakan `realtime.messages` memakai `is_room_member` dan tim
  - Bergantung: MODE-11, MODE-19, ROOM (channel privat)

- [x] **MODE-21** Tulis `usePairChannel` (langganan channel pasangan, pembersihan saat layar ditinggalkan)
  - Rujukan: AGENTS.md 7.7, 19.5
  - Selesai bila: `usePairChannel.test.ts` memeriksa `subscribes once and unsubscribes on unmount`; semua channel berbagi satu koneksi
  - Bergantung: MODE-20

- [x] **MODE-22** Bangun layar Heart to Heart M5 langkah 1 dan 2 dengan penanda "Step 1/2" dan "Kunci Jawaban"
  - Rujukan: FR-MODE-05, AGENTS.md 10.5, 10.9, kanvas M5, S5; PRD 11 (langkah 1 Quick belum ada di kanvas)
  - Selesai bila: `HeartToHeartScreen.test.tsx` memeriksa `opens step 2 only after step 1 locks` dan `fills the subject placeholder per step`; waktu baca hanya di langkah 1
  - Bergantung: MODE-18, MODE-21, MODE-10, ENG-33

- [x] **MODE-23** Bangun hasil ronde Heart to Heart (M5, S6): "Pilihan kamu" dan "Tebakan {nama}", status match dua arah, 5 detik atau 8 detik Study Case
  - Rujukan: FR-MODE-05, AGENTS.md 4.13, 10.9, kanvas M5, S6
  - Selesai bila: `PartnerCompareCards.test.tsx` memeriksa `stacks cards for long answers` dan `shows Perfect Sync when both guesses match`; durasi dari `revealMs`
  - Bergantung: MODE-22

- [x] **MODE-24** Tulis tombol "Tahan dulu" (tunda ronde berikutnya paling lama 30 detik) di server dan klien
  - Rujukan: FR-CASE-05, AGENTS.md 4.16, `HOLD_MAX_MS`
  - Selesai bila: `holdNext.test.ts` memeriksa `delays next by at most 30000 ms` dan `ignores a second hold from the same pair`; `next` menghormati tunda
  - Bergantung: MODE-23, ENG-18

- [x] **MODE-25** Hitung dan tampilkan persentase kekompakan Heart to Heart di hasil akhir (desain dulu)
  - Rujukan: PRD 11, AGENTS.md 4.13, OQ-09
  - Selesai bila: `FinalResultPartner.test.tsx` memeriksa `shows the percentage from correct guesses`; susunan disetujui
  - Bergantung: MODE-12, ENG-30, ENG-33

- [ ] **MODE-26** Konfirmasi OQ-04 (langkah ketiga Heart to Heart) sebelum mengunci alur dua langkah
  - Rujukan: OQ-04, PRD 15
  - Selesai bila: keputusan pemilik produk dicatat di PRD 15; bila "ya", buat task tambahan
  - Bergantung: -

### This or That (MODE)

- [x] **MODE-27** Sambungkan penilaian This or That di `close` (pilihan sama memberi 100 poin ke kedua anggota, dua opsi)
  - Rujukan: FR-MODE-07, AGENTS.md 4.5, 7.4
  - Selesai bila: `thisOrThat.test.ts` memeriksa `awards 100 to both on the same choice` dan `counts matches for the final percentage`
  - Bergantung: MODE-09, MODE-13, ENG-17

- [x] **MODE-28** Bangun layar This or That M6 (dua kartu bertumpuk, cip "or", kartu radius 28 px)
  - Rujukan: FR-MODE-07, AGENTS.md 10.5, kanvas M6
  - Selesai bila: `ThisOrThatScreen.test.tsx` memeriksa `renders two stacked cards with the or chip` dan `locks on first tap`
  - Bergantung: MODE-27, ENG-25

- [x] **MODE-29** Bangun S7 pilihan panjang (judul display 22 px, penjelasan 3 baris, tinggi minimal 150 px)
  - Rujukan: FR-CASE-03, AGENTS.md 10.9, kanvas S7
  - Selesai bila: `ThisOrThatLong.test.tsx` memeriksa `clamps the explanation to three lines` dan tidak terpotong pada skala 1,3
  - Bergantung: MODE-28, ENG-27

- [x] **MODE-30** Rancang dan bangun hasil ronde This or That dan hasil akhir "Kalian 80% kompak!"
  - Rujukan: FR-MODE-07, PRD 11, AGENTS.md 4.5, 5, OQ-09
  - Selesai bila: catatan desain disetujui; `ThisOrThatResult.test.tsx` memeriksa `shows the compatibility percentage from matches over rounds`
  - Bergantung: MODE-12, MODE-28, ENG-33

### Lintas mode (MODE)

- [x] **MODE-31** Hubungkan `getStrategy` ke enam mode kuis di `close`, `next`, dan `start`
  - Rujukan: AGENTS.md 7.3, 7.8
  - Selesai bila: `strategyRegistry.test.ts` memeriksa `maps every non-creative mode to a strategy`; Doodle Date dan Arcade Rush tetap ditangani task tahap 11 dan 12
  - Bergantung: MODE-01, MODE-05, MODE-09, ENG-17

- [x] **MODE-32** Pastikan peta syarat mode di lobi (jumlah peserta, bot, Ready) dibaca dari `MODE_RULES` untuk semua mode kuis
  - Rujukan: FR-LOBBY-02, AGENTS.md 4.10, N5
  - Selesai bila: `startRequirements.test.ts` memeriksa daftar periksa untuk tiap mode dan alasan nonaktif "Belum bisa mulai nih"
  - Bergantung: ENG-16, MODE-31

- [x] **MODE-33** Uji aturan anggaran payload dan jumlah query RPC untuk semua mode kuis
  - Rujukan: AGENTS.md 19.2, 19.6, 9.6
  - Selesai bila: `roundPayload.test.ts` mencakup tiap mode; `rpcQueryBudget.test.ts` memeriksa maksimal 4 query per RPC dan snapshot maksimal 2 query pada deskripsi migrasi
  - Bergantung: ENG-08, MODE-31

- [x] **MODE-34** Ubah Know Your Partner ke mekanisme 2 jawaban timbal-balik dalam 1 layar (`ANSWER` + `GUESS`), perbaiki `submit_answer` dual-answer, dan tampilkan perbandingan hasil pasangan
  - Rujukan: AGENTS.md 4.4, 4.13, 10.5; PRD 8.4; Kuvka Mobile UI UX v2
  - Selesai bila: `MODE_RULES.KNOW_YOUR_PARTNER.subjectRule` adalah `BOTH`; `submit_answer` baru mengembalikan `all_answered = true` setelah semua pemain mengirim `ANSWER` dan `GUESS`; `KnowYourPartnerView` (Tailwind CSS) menampilkan 2 bagian dalam 1 layar; `PartnerRoundResultView` menampilkan perbandingan dua arah ("Pilihan kamu" vs "Tebakan pasangan" dan sebaliknya) tanpa kotak kunci sistem; soal `PARTNER` simetris; `game-engine` ter-deploy dan seluruh unit test/lint/typecheck lulus
  - Bergantung: MODE-09, DB-41

- [x] **MODE-35** Hilangkan timer sepenuhnya pada mode tebakan pasangan (`KNOW_YOUR_PARTNER` & `HEART_TO_HEART`) di DB, engine, dan UI
  - Rujukan: AGENTS.md 4.4, 4.13; Kuvka Mobile UI UX v2
  - Selesai bila: `isUntimedMode` mengembalikan `true` untuk `KNOW_YOUR_PARTNER` dan `HEART_TO_HEART`; `apply_round_start` menyetel `deadline_at = null` bila `p_duration_ms <= 0`; `QuestionScreen` menyembunyikan `TimerBar`/`ReadTimeBanner` serta label `"Tanpa timer · Jawab santai"`, `"Study Case"`, dan `"Mixed"` di dalam game; `RoomSettingsSheet` menyembunyikan pengatur waktu jawab; `game-engine` ter-deploy dan unit test lulus
  - Bergantung: MODE-34

### Keputusan terbuka (ENG)

- [ ] **ENG-33** Konfirmasi OQ-08 dan OQ-09 sebelum menyetel angka dan mendesain layar hasil
  - Rujukan: OQ-08, OQ-09, PRD 15
  - Selesai bila: pemilik produk memutuskan penyetel angka waktu baca, peluang 60%, tingkat bot, dan siapa merancang layar yang belum ada di kanvas; hasilnya dicatat di PRD 15
  - Bergantung: -

---

## Tahap 11 sampai 13: Doodle Date, Gallery, Arcade Rush, Profil

Membangun mode kreatif (Doodle Date, Gallery, Arcade Rush Heart Catch) dan seluruh sisi profil pemain (Profil, Edit Profil, Pengaturan, Riwayat, Hapus akun) di atas modul `@game` yang sudah ada.

### Doodle Date: aturan dan server

- [ ] **DOODLE-01** Lengkapi validator `validateDrawing` di `@game/doodle.ts` untuk struktur goresan
  - Rujukan: FR-MODE-08, AGENTS.md 4.14, 19.6
  - Selesai bila: `strokeValidator.test.ts` menguji batas 300 goresan, 4000 titik, 24 KB JSON, koordinat 0 sampai 1000, warna dan kuas tidak sah ditolak
  - Bergantung: -

- [ ] **DOODLE-02** Tulis `simplifyStroke` untuk membuang titik berjarak kurang dari 4 satuan
  - Rujukan: AGENTS.md 4.14
  - Selesai bila: `drops points closer than 4 units to the previous point` lulus dan titik awal serta akhir selalu tersimpan
  - Bergantung: DOODLE-01

- [ ] **DOODLE-03** Tulis `normalizePoint` untuk mengubah koordinat layar ke bilangan bulat 0 sampai 1000
  - Rujukan: AGENTS.md 4.14, 19.7
  - Selesai bila: `normalizes touch coordinates to 0-1000 integers` dan `clamps out-of-canvas points` lulus
  - Bergantung: -

- [ ] **DOODLE-04** Tulis `buildStrokePaths(strokes, size)` yang dipakai bersama hasil ronde dan Gallery
  - Rujukan: AGENTS.md 19.7, M7, 06
  - Selesai bila: `scales strokes to the given canvas size` dan `returns one path per stroke` lulus
  - Bergantung: DOODLE-01

- [ ] **DOODLE-05** Tulis strategi `doodleMode` (`pickResponders`, `scoreRound` tanpa skor, `isFinished`)
  - Rujukan: AGENTS.md 7.3, 4.14
  - Selesai bila: `awards no score in doodle rounds` dan `finishes after the configured rounds` lulus
  - Bergantung: -

- [ ] **DOODLE-06** Tulis pemilih tema `pickDoodlePrompts` per kategori Animals, Plants, Objects, Mixed tanpa `order by random()`
  - Rujukan: AGENTS.md 4.14, 9.5
  - Selesai bila: `picks unique prompts for the category` dan `mixes categories when Mixed` lulus dengan seed tetap
  - Bergantung: DOODLE-05

- [ ] **DOODLE-07** Tambah batas panjang tema Quick 24 dan Study Case 90 pada kelayakan main kategori `DRAW`
  - Rujukan: AGENTS.md 7.10, 4.16
  - Selesai bila: `rejects draw prompts over the style limit` lulus
  - Bergantung: DOODLE-06

- [ ] **DOODLE-08** Tulis migrasi tabel `drawings` dengan RLS anggota room, unik (`room_id`, `round_no`, `player_id`), dan indeks `drawings(player_id, created_at desc, id desc)`
  - Rujukan: AGENTS.md 7.4, 7.5, 9.6
  - Selesai bila: berkas migrasi diterapkan lewat MCP Supabase ke `kuvka-dev` dan advisor tanpa temuan
  - Bergantung: DB-01

- [ ] **DOODLE-09** Tulis RPC `submit_drawing` dengan `on conflict do nothing` di bawah kunci baris `rooms`
  - Rujukan: FR-MODE-08, AGENTS.md 8, 7.8
  - Selesai bila: SQL memeriksa status, ronde, dan anggota. `submitDrawing` service diuji dengan klien tiruan `forwards stroke payload to submit_drawing`
  - Bergantung: DOODLE-08, DOODLE-01

- [ ] **DOODLE-10** Tulis RPC `react_drawing` untuk reaksi Cute!, LOL, Masterpiece pada gambar pasangan
  - Rujukan: AGENTS.md 4.14, 7.8
  - Selesai bila: server menolak reaksi pada gambar sendiri. `reactDrawing` service diuji `rejects unknown reaction`
  - Bergantung: DOODLE-08

- [ ] **DOODLE-11** Tulis penghapusan gambar terlama saat melampaui 100 per pemain di dalam transaksi `submit_drawing` dengan kunci baris `profiles`
  - Rujukan: AGENTS.md 8, 4.14
  - Selesai bila: migrasi memuat kunci dan `MAX_DRAWINGS_PER_PLAYER` dipakai sebagai satu-satunya konstanta, advisor bersih
  - Bergantung: DOODLE-09

- [ ] **DOODLE-12** Tulis RPC `delete_drawing` yang hanya menghapus gambar milik pemanggil
  - Rujukan: FR-GAL-04, AGENTS.md 4.14
  - Selesai bila: gambar pasangan tidak ikut terhapus. `deleteDrawing` service diuji `calls delete_drawing with the drawing id`
  - Bergantung: DOODLE-08

- [ ] **DOODLE-13** Tulis RPC `list_gallery` berkursor (`created_at`, `id`) dengan `p_limit` maksimum 50 dan 12 pasang per halaman
  - Rujukan: FR-GAL-01, FR-GAL-02, FR-GAL-06, AGENTS.md 9.9
  - Selesai bila: query mengambil `p_limit + 1` tanpa `count(*)`, hanya peserta room yang bisa membaca, hasil `items` dan `next_cursor`
  - Bergantung: DOODLE-08

- [ ] **DOODLE-14** Tulis `galleryService.listGallery` yang meneruskan kursor dan berhenti saat `next_cursor` kosong
  - Rujukan: FR-GAL-06, AGENTS.md 9.9
  - Selesai bila: `passes the cursor to list_gallery` dan `does not call again when next_cursor is empty` lulus
  - Bergantung: DOODLE-13

- [ ] **DOODLE-15** Sambungkan aksi `start` dan `close` di `game-engine` untuk mode Doodle Date (tema pada `round.started`, durasi Round Time, hasil tanpa skor)
  - Rujukan: AGENTS.md 7.7, 7.8, 4.14
  - Selesai bila: `roundPayload.test.ts` mencakup payload tema Quick dan Study Case di bawah 1 KB dan 2 KB
  - Bergantung: DOODLE-05, DOODLE-06, ENG-01

### Doodle Date: layar dan Gallery

- [ ] **DOODLE-16** Buat komponen `ColorSwatch` dan `BrushButton` untuk enam warna goresan dan dua ukuran kuas
  - Rujukan: AGENTS.md 4.14, 10.5, M7
  - Selesai bila: `ColorSwatch.test.tsx` menguji keadaan bawaan, terpilih, nonaktif. Target sentuh 48 dp, label aksesibilitas ada
  - Bergantung: UI-01

- [ ] **DOODLE-17** Buat `DrawingToolbar` berisi warna, kuas, Undo, dan Clear
  - Rujukan: AGENTS.md 10.4, M7, FR-PROF-04
  - Selesai bila: `calls onUndo and onClear` lulus, teks dari `copy.ts`
  - Bergantung: DOODLE-16

- [ ] **DOODLE-18** Buat hook `useDrawingHistory` untuk daftar goresan, Undo, dan Clear tanpa mengubah state langsung
  - Rujukan: AGENTS.md 4.14, 9.2
  - Selesai bila: `undo removes the last stroke` dan `clear empties all strokes` lulus
  - Bergantung: DOODLE-01

- [ ] **DOODLE-19** Buat `DrawingCanvas` Skia dengan goresan aktif pada shared value dan goresan selesai digabung ke satu gambar
  - Rujukan: AGENTS.md 19.7, M7
  - Selesai bila: pengendali sentuh dilepas saat unmount (diuji lewat tiruan), perulangan tidak memanggil setter state, bingkai `cream` radius 20
  - Bergantung: DOODLE-18, DOODLE-02, DOODLE-03

- [ ] **DOODLE-20** Buat dialog konfirmasi Clear yang menghormati pengaturan "Tanya dulu sebelum Clear"
  - Rujukan: AGENTS.md 10.7, 10.8, N10
  - Selesai bila: `skips confirmation when the setting is off` dan `focuses the safe action by default` lulus
  - Bergantung: DOODLE-17, PROF-09

- [ ] **DOODLE-21** Rakit layar menggambar `DoodleScreen` dengan kartu tema, bilah waktu, tombol Done, dan kirim otomatis 1 detik sebelum tenggat
  - Rujukan: FR-MODE-08, AGENTS.md 4.14, 10.4, M7, S8
  - Selesai bila: `submits once at deadline minus 1s` dan `submits early on Done` lulus, layar dimuat dengan `React.lazy`
  - Bergantung: DOODLE-19, DOODLE-17, DOODLE-09, ROOM-01

- [ ] **DOODLE-22** Buat kartu tema adegan Study Case yang dapat dilipat di atas kanvas
  - Rujukan: AGENTS.md 10.9, S8
  - Selesai bila: `collapses without resizing the canvas` lulus dan tema 90 karakter terbaca pada skala fon 1,3
  - Bergantung: DOODLE-21

- [ ] **DOODLE-23** Buat layar hasil ronde Doodle Date: dua gambar berdampingan 8 detik dan tombol reaksi
  - Rujukan: AGENTS.md 4.14, M7, FR-MODE-08
  - Selesai bila: `shows both drawings side by side` dan `allows one reaction only` lulus
  - Bergantung: DOODLE-04, DOODLE-10

- [ ] **DOODLE-24** Buat tampilan "Our Gallery" di hasil akhir Doodle Date tanpa pemenang dan tanpa skor
  - Rujukan: AGENTS.md 4.14, 05
  - Selesai bila: `renders all drawings of the match` lulus dan tidak ada elemen skor
  - Bergantung: DOODLE-23

- [ ] **DOODLE-25** Buat komponen `DrawingPairCard` ber-`React.memo` untuk pasangan gambar, tema, tanggal, dan reaksi
  - Rujukan: FR-GAL-01, AGENTS.md 4.14, 9.8, 06
  - Selesai bila: `DrawingPairCard.test.tsx` menguji keadaan bawaan dan reaksi kosong
  - Bergantung: DOODLE-04

- [ ] **DOODLE-26** Buat hook `useGalleryPages` untuk halaman pertama, halaman lanjut, dedup `id`, refresh, dan guard panggilan ganda
  - Rujukan: FR-GAL-06, AGENTS.md 9.9
  - Selesai bila: `ignores onEndReached while a call is running` dan `drops duplicate ids` lulus
  - Bergantung: DOODLE-14

- [ ] **DOODLE-27** Rakit `GalleryScreen` dengan `FlatList` (`onEndReachedThreshold` 0,5, `initialNumToRender` 4, `windowSize` 5)
  - Rujukan: FR-GAL-06, AGENTS.md 9.9, 19.3, 06
  - Selesai bila: `requests next page near the end` lulus, indikator memuat tampil di kaki daftar
  - Bergantung: DOODLE-25, DOODLE-26

- [ ] **DOODLE-28** Tambah baris galat halaman dengan "Coba Lagi" yang mempertahankan halaman termuat
  - Rujukan: FR-GAL-06, AGENTS.md 9.9
  - Selesai bila: `keeps loaded pages when a page fails` dan `retries the failed page` lulus
  - Bergantung: DOODLE-27

- [ ] **DOODLE-29** Buat keadaan Gallery kosong dengan Kuvi tidur dan tombol "Buat Room"
  - Rujukan: FR-GAL-05, AGENTS.md 10.8, N9
  - Selesai bila: `shows empty state when no drawings` lulus, teks dari `copy.ts`
  - Bergantung: DOODLE-27, UI-02

- [ ] **DOODLE-30** Buat bottom sheet konfirmasi hapus gambar dengan "Nggak Jadi" sebagai aksi utama
  - Rujukan: FR-GAL-04, AGENTS.md 10.8, N10
  - Selesai bila: `calls deleteDrawing only after confirm` lulus dan gambar pasangan tetap ada di daftar
  - Bergantung: DOODLE-12, DOODLE-27

- [ ] **DOODLE-31** Buat alur "Simpan Gambar": izin W9, snapshot kanvas ke PNG, simpan lewat `expo-media-library`
  - Rujukan: FR-GAL-03, AGENTS.md 19.7, W9
  - Selesai bila: `saves PNG after permission granted` dan `shows rationale when permission denied` lulus dengan tiruan modul
  - Bergantung: DOODLE-04

- [ ] **DOODLE-32** Tambah salinan `copy.ts` untuk Doodle Date dan Gallery sesuai tabel bagian 5
  - Rujukan: AGENTS.md 5, 2 (aturan 6 sampai 8)
  - Selesai bila: semua kunci diuji ada oleh `copy.test.ts` dan melewati `/bahasa-inti`, `/humanizer-id`, `/stop-slop`
  - Bergantung: -

### Arcade Rush: aturan dan server

- [ ] **ARC-01** Lengkapi `heartCatchRules.ts` di `@game` untuk nilai benda dan aturan combo
  - Rujukan: FR-MODE-09, AGENTS.md 4.15, 19.7
  - Selesai bila: `heartCatchRules.test.ts` menguji +10, +50, -20, combo reset, pengali tiap 5 tangkapan maksimum 3x, skor ronde tidak di bawah nol
  - Bergantung: -

- [ ] **ARC-02** Tulis `createSpawner(seed)` berbasis `mulberry32` untuk urutan dan posisi benda
  - Rujukan: FR-MODE-09, AGENTS.md 4.15
  - Selesai bila: `produces identical sequences for the same seed` dan `ramps fall speed over time` lulus
  - Bergantung: ARC-01

- [ ] **ARC-03** Tulis `ARCADE_MAX_SCORE_PER_SECOND` dan `maxScoreAt(seconds)` untuk batas server
  - Rujukan: AGENTS.md 4.15, 19.6, OQ-08
  - Selesai bila: `botSimulator.test.ts` menguji batas dengan seed tetap dan konstanta dipakai server dan klien dari satu sumber
  - Bergantung: ARC-01, ARC-27

- [ ] **ARC-04** Tulis `simulateBotScore(level, seconds, rng)` dengan rentang Easy 40 sampai 55%, Normal 55 sampai 75%, Hard 75 sampai 90%
  - Rujukan: AGENTS.md 4.15, 4.11
  - Selesai bila: `keeps each level inside its percent range` dan `is repeatable with a fixed seed` lulus
  - Bergantung: ARC-03, BOT-01

- [ ] **ARC-05** Tulis strategi `arcadeMode` (`pickResponders`, `scoreRound` dari jumlah `SCORE`, `isFinished`, tim 4 peserta)
  - Rujukan: AGENTS.md 7.3, 4.15
  - Selesai bila: `sums round scores into match score` dan `sums team members for 4 players` lulus
  - Bergantung: ARC-01

- [ ] **ARC-06** Tulis migrasi kolom `answers.value` dan check constraint `kind = SCORE` mewajibkan `value`
  - Rujukan: AGENTS.md 7.4
  - Selesai bila: migrasi diterapkan lewat MCP Supabase ke `kuvka-dev`, advisor bersih
  - Bergantung: DB-01

- [ ] **ARC-07** Tulis RPC `submit_arcade_score` dengan satu `insert ... on conflict do update`, batas tenggat plus 2 detik, dan penolakan skor melebihi batas per detik
  - Rujukan: FR-MODE-09, AGENTS.md 4.15, 8, 13
  - Selesai bila: SQL memeriksa status, ronde, dan anggota. Kode galat `SCORE_TOO_HIGH` dan `ROUND_CLOSED` terdaftar di `errorCodes.ts`
  - Bergantung: ARC-06, ARC-03

- [ ] **ARC-08** Tulis `arcadeService.submitArcadeScore` dengan throttle 10 detik dan satu kiriman final
  - Rujukan: AGENTS.md 4.15, 9.8
  - Selesai bila: `throttles submits to once per 10 seconds` dan `sends a final submit on round end` lulus
  - Bergantung: ARC-07

- [ ] **ARC-09** Sambungkan aksi `start` dan `close` di `game-engine` untuk Arcade Rush (`seed` pada `round.started`, skor bot saat tutup ronde)
  - Rujukan: AGENTS.md 4.15, 7.8, 8
  - Selesai bila: bot ditulis hanya oleh `apply_round_result` pemenang compare-and-set, payload di bawah 1 KB
  - Bergantung: ARC-04, ARC-05, ENG-01

- [ ] **ARC-10** Tulis `broadcastArcadeScores` lewat channel `room:{room_id}` untuk event `arcade.scores` tiap 2 detik tanpa tulis DB
  - Rujukan: NFR-RT-05, AGENTS.md 7.7, 19.2
  - Selesai bila: `sends at most one arcade.scores per 2 seconds` lulus dan memakai klien Supabase tunggal
  - Bergantung: ROOM-02

### Arcade Rush: gim dan layar

- [ ] **ARC-11** Tulis `createGameLoop` dengan langkah tetap 1/60 dan akumulator, selisih frame dibatasi 100 ms
  - Rujukan: AGENTS.md 19.7
  - Selesai bila: `caps frame delta at 100ms` dan `runs fixed steps from the accumulator` lulus
  - Bergantung: ARC-01

- [ ] **ARC-12** Tulis `createObjectPool` berukuran tetap 24 tanpa alokasi pada perulangan
  - Rujukan: AGENTS.md 19.2, 19.7
  - Selesai bila: `never exceeds 24 active objects` dan `reuses released slots` lulus
  - Bergantung: ARC-01

- [ ] **ARC-13** Tulis `detectCatch(basket, objects)` dengan kotak pembatas O(n)
  - Rujukan: AGENTS.md 19.7
  - Selesai bila: `catches objects overlapping the basket` dan `ignores objects outside the basket` lulus
  - Bergantung: ARC-12

- [ ] **ARC-14** Tulis `stepWorld` yang menggabungkan spawner, pool, deteksi tangkapan, skor, dan combo
  - Rujukan: AGENTS.md 4.15, 19.7
  - Selesai bila: `resets combo on missed heart` dan `applies multiplier after 5 catches` lulus
  - Bergantung: ARC-02, ARC-12, ARC-13

- [ ] **ARC-15** Buat hook `useBasketGesture` dengan satu ibu jari dan posisi pada shared value
  - Rujukan: AGENTS.md 4.15, 19.3
  - Selesai bila: `clamps basket inside arena bounds` lulus dan gesture dilepas saat unmount
  - Bergantung: -

- [ ] **ARC-16** Buat renderer Skia `ArcadeArena` untuk hati merah muda, emas, retak, dan keranjang dari path kanvas
  - Rujukan: AGENTS.md 4.15, 19.7, M8
  - Selesai bila: arena 360 x 540 diskalakan satu kali lewat transformasi, tanpa berkas gambar, 30 fps pada Lite Mode
  - Bergantung: ARC-14, ARC-15

- [ ] **ARC-17** Buat `ArcadeHud` (skor, combo, sisa waktu) dengan pembaruan skor paling sering 4 kali per detik
  - Rujukan: AGENTS.md 10.5, 19.7, M8
  - Selesai bila: `updates score at most 4 times per second` lulus, sisa waktu dari `deadline_ms`
  - Bergantung: ARC-14

- [ ] **ARC-18** Buat `OpponentScoreboard` kecil di atas arena yang bergerak dari event `arcade.scores`
  - Rujukan: FR-MODE-09, AGENTS.md 10.4
  - Selesai bila: `updates on arcade.scores` dan `ignores events with an older round_no` lulus
  - Bergantung: ARC-10

- [ ] **ARC-19** Rakit `ArcadeScreen` dimuat malas, simpan skor tiap 10 detik dan sekali saat ronde berakhir
  - Rujukan: FR-MODE-09, AGENTS.md 4.15, 9.8, M8
  - Selesai bila: `submits on round end` lulus dan tidak ada polling HTTP
  - Bergantung: ARC-16, ARC-17, ARC-18, ARC-08

- [ ] **ARC-20** Buat layar hasil ronde dan hasil akhir Arcade Rush (skor per ronde, "New High Score!", tim 4 peserta)
  - Rujukan: AGENTS.md 4.15, 5, PRD 11 (layar belum ada di kanvas)
  - Selesai bila: `shows New High Score only when beaten` lulus dan susunan diusulkan dulu sesuai OQ-09
  - Bergantung: ARC-19, DOC-04

- [ ] **ARC-21** Tambah penanda tegas "Geser buat nangkep hati" dan hitung mundur awal ronde
  - Rujukan: AGENTS.md 5, M8
  - Selesai bila: teks dari `copy.ts`, `shows hint only before first touch` lulus
  - Bergantung: ARC-19

- [ ] **ARC-22** Terapkan Lite Mode pada Arcade Rush (30 fps, tanpa confetti, tanpa gerak maskot)
  - Rujukan: AGENTS.md 19.4, 19.7
  - Selesai bila: `uses 30 fps when lite mode is on` lulus, aturan gim dan skor tidak berubah
  - Bergantung: ARC-16, A11Y-01

- [ ] **ARC-23** Tulis tes anggaran `arcadeBudget.test.ts` untuk 24 benda, 1 koneksi WebSocket, 1 kiriman per 2 detik
  - Rujukan: AGENTS.md 19.2, 19.6
  - Selesai bila: tiga batas diuji dari konstanta tunggal
  - Bergantung: ARC-12, ARC-10

- [ ] **ARC-24** Konfirmasi OQ-08 (nilai benda arcade, tingkat bot, batas skor per detik) dengan pemilik produk
  - Rujukan: PRD 15 OQ-08, AGENTS.md 4.15
  - Selesai bila: keputusan dicatat di PRD 15 dan `ARCADE_REFERENCE_SCORE_PER_SECOND` diperbarui bila berubah
  - Bergantung: -

- [ ] **ARC-25** Tambah salinan `copy.ts` untuk Arcade Rush (Heart Catch, Score, Combo x3, New High Score!)
  - Rujukan: AGENTS.md 5
  - Selesai bila: kunci diuji ada oleh `copy.test.ts` dan melewati ketiga skill bahasa
  - Bergantung: -

- [ ] **ARC-26** Catat batas arcade pada `ASSETS.md` bahwa mode ini tanpa berkas gambar
  - Rujukan: AGENTS.md 4.15, 18
  - Selesai bila: baris tabel "Needed" kosong untuk arcade dan catatan tertulis
  - Bergantung: -

- [ ] **ARC-27** Putuskan angka awal `ARCADE_MAX_SCORE_PER_SECOND` dan `ARCADE_REFERENCE_SCORE_PER_SECOND` dari simulasi sempurna Heart Catch
  - Rujukan: AGENTS.md 4.15, OQ-08
  - Selesai bila: `ARCADE_MAX_SCORE_PER_SECOND` lebih besar dari skor sempurna hasil `stepWorld` dengan seed tetap, diuji `never rejects a perfect run`
  - Bergantung: ARC-14

### Profil, Pengaturan, dan Riwayat

- [ ] **PROF-01** Tulis migrasi indeks `room_players(user_id, joined_at desc, id desc)` untuk kursor riwayat
  - Rujukan: AGENTS.md 9.6, 9.9
  - Selesai bila: migrasi diterapkan lewat MCP Supabase, advisor kinerja bersih
  - Bergantung: DB-01

- [ ] **PROF-02** Tulis RPC `get_profile_summary` untuk Match, Win, Kekompakan, pasangan tersering, dan tiga mode favorit dalam satu panggilan
  - Rujukan: FR-PROF-01, AGENTS.md 10.7, 9.6
  - Selesai bila: query bot dikecualikan, paling banyak 4 query, tanpa profil pemain lain
  - Bergantung: PROF-01

- [ ] **PROF-03** Tulis `profileService.getProfileSummary` dan `updateProfile` dengan pemetaan `AppError`
  - Rujukan: FR-PROF-01, FR-PROF-02, AGENTS.md 9.8
  - Selesai bila: `maps rpc errors to AppError` dan `sends trimmed display name` lulus
  - Bergantung: PROF-02

- [ ] **PROF-04** Tulis RPC `update_profile` dengan validasi nama 1 sampai 20 karakter dan warna avatar dari palet
  - Rujukan: FR-PROF-02, AGENTS.md 10.7, 13
  - Selesai bila: server menolak nama kosong atau lebih dari 20 karakter dengan `INVALID_DISPLAY_NAME`
  - Bergantung: DB-01

- [ ] **PROF-05** Tulis `validateDisplayName` di `@game/limits.ts` dengan `DISPLAY_NAME_LENGTH`
  - Rujukan: FR-PROF-02, AGENTS.md 13
  - Selesai bila: `rejects empty and 21-char names` dan `trims surrounding spaces` lulus
  - Bergantung: -

- [ ] **PROF-06** Buat komponen `StatTile` dan `ProfileStats` tiga kolom
  - Rujukan: AGENTS.md 10.6, 10.7, P1
  - Selesai bila: `StatTile.test.tsx` menguji bawaan dan memuat
  - Bergantung: UI-01

- [ ] **PROF-07** Buat `useProfileStore` (Zustand) dengan selector sempit
  - Rujukan: AGENTS.md 6, 9.8, 19.3
  - Selesai bila: `updates display name without mutating state` lulus
  - Bergantung: PROF-03

- [ ] **PROF-08** Rakit `ProfileScreen` dengan avatar inisial, kartu "Paling sering main bareng", tiga mode favorit, dan tautan Gallery, riwayat, Pengaturan, "Keluar"
  - Rujukan: FR-PROF-01, AGENTS.md 10.7, P1
  - Selesai bila: `renders summary values` dan `shows loading and error states` lulus
  - Bergantung: PROF-06, PROF-07, AUTH-01

- [ ] **PROF-09** Buat `SettingsProvider` (Context) dengan AsyncStorage untuk Lite Mode, Maskot bergerak, Getar pas Locked in!, Tanya dulu sebelum Clear
  - Rujukan: FR-PROF-04, AGENTS.md 10.7, 6
  - Selesai bila: `persists values across restarts` dan `falls back to defaults when storage fails` lulus
  - Bergantung: SETUP-01

- [ ] **PROF-10** Rakit `SettingsScreen` P3 tanpa kartu "Pasang Kuvka di HP"
  - Rujukan: FR-PROF-04, AGENTS.md 10.7, P3, OQ-02
  - Selesai bila: `does not render the install card` lulus dan sakelar punya `accessibilityState`
  - Bergantung: PROF-09, DOC-02

- [ ] **PROF-11** Sambungkan Lite Mode "Auto, On, Off" ke `ThemeProvider` dengan deteksi `expo-device` dan `AccessibilityInfo`
  - Rujukan: AGENTS.md 19.4, 10.7
  - Selesai bila: `on and off override auto detection` dan `auto enables at 3 GB or less` lulus
  - Bergantung: PROF-09, A11Y-01

- [ ] **PROF-12** Sambungkan getar `expo-haptics` pada "Locked in!" sesuai pengaturan
  - Rujukan: AGENTS.md 10.7, OQ-05
  - Selesai bila: `vibrates only when the setting is on` lulus
  - Bergantung: PROF-09, DOC-03

- [ ] **PROF-13** Buat komponen `AvatarColorPicker` enam warna palet dan `CharCounter` untuk Edit Profil
  - Rujukan: AGENTS.md 10.7, P2
  - Selesai bila: `AvatarColorPicker.test.tsx` menguji terpilih dan nonaktif
  - Bergantung: UI-01

- [ ] **PROF-14** Rakit `EditProfileScreen` dengan tombol "Simpan" nonaktif saat nama tidak sah
  - Rujukan: FR-PROF-02, AGENTS.md 10.7, P2
  - Selesai bila: `disables save for invalid name` dan `shows Nama maksimal 20 karakter ya` lulus
  - Bergantung: PROF-05, PROF-13, PROF-03, DOC-03

- [ ] **PROF-15** Tulis RPC `list_history` berkursor dengan parameter `p_mode`, `p_limit` maksimum 50, dan filter di server
  - Rujukan: FR-PROF-03, FR-PROF-07, AGENTS.md 9.9, 9.6
  - Selesai bila: hanya room `FINISHED` milik pemain, urutan sama dengan indeks kursor, `next_cursor` kosong saat habis
  - Bergantung: PROF-01

- [ ] **PROF-16** Tulis `historyService.listHistory` yang meneruskan kursor dan filter
  - Rujukan: FR-PROF-07, AGENTS.md 9.9
  - Selesai bila: `passes cursor and mode filter` dan `does not call again when next_cursor is empty` lulus
  - Bergantung: PROF-15

- [ ] **PROF-17** Buat hook `useHistoryPages` dengan dedup `id`, refresh tarik, dan penolakan panggilan ganda
  - Rujukan: FR-PROF-07, AGENTS.md 9.9
  - Selesai bila: `refetches first page on pull to refresh` dan `ignores onEndReached while loading` lulus
  - Bergantung: PROF-16

- [ ] **PROF-18** Rakit `HistoryScreen` W6 dengan `FlatList`, 20 baris per halaman, dan filter mode dikirim ke server
  - Rujukan: FR-PROF-03, FR-PROF-07, AGENTS.md 9.9, W6
  - Selesai bila: `requests a new page when mode filter changes` lulus, klien tidak menyaring daftar termuat
  - Bergantung: PROF-17, OQ-01 via DOC-01

- [ ] **PROF-19** Tambah keadaan riwayat kosong dan baris galat "Coba Lagi" dengan halaman termuat tetap tampil
  - Rujukan: AGENTS.md 9.9, 10.8
  - Selesai bila: `keeps loaded rows when a page fails` lulus dan keadaan kosong memakai Kuvi tidur
  - Bergantung: PROF-18

- [ ] **PROF-20** Sambungkan riwayat 5 baris terakhir di Beranda memakai `HOME_HISTORY_LIMIT` tanpa halaman lanjutan
  - Rujukan: AGENTS.md 9.9, 10.4
  - Selesai bila: `requests only 5 rows` lulus
  - Bergantung: PROF-16

- [ ] **PROF-21** Tulis RPC dan aksi "Hapus semua gambar di Gallery" dengan dialog konfirmasi permanen
  - Rujukan: FR-PROF-05, AGENTS.md 10.7, P3, N10
  - Selesai bila: `calls delete-all only after confirm` lulus dan hanya gambar milik pemanggil yang terhapus
  - Bergantung: DOODLE-12, PROF-10

- [ ] **PROF-22** Tulis Edge Function `delete-account` yang menghapus akun, profil, dan gambar, lalu mengosongkan nama pada riwayat pemain lain menjadi "Pemain"
  - Rujukan: FR-PROF-06, AGENTS.md 7.8, 10.7, W8
  - Selesai bila: kunci `service_role` hanya sebagai rahasia fungsi, sesi pemanggil diperiksa, deploy lewat MCP Supabase
  - Bergantung: DB-01, AUTH-01

- [ ] **PROF-23** Tulis `accountService.deleteAccount` dan `canConfirmDelete(input)` untuk kata "HAPUS"
  - Rujukan: FR-PROF-06, W8
  - Selesai bila: `accepts only the exact word HAPUS` dan `signs out after success` lulus
  - Bergantung: PROF-22

- [ ] **PROF-24** Rakit layar `DeleteAccountScreen` W8 dengan kolom ketik "HAPUS" dan tombol aman sebagai aksi utama
  - Rujukan: FR-PROF-06, AGENTS.md 10.8, W8
  - Selesai bila: `disables delete until HAPUS is typed` lulus
  - Bergantung: PROF-23, PROF-10

- [ ] **PROF-25** Konfirmasi OQ-02, OQ-03, dan OQ-05 dengan pemilik produk
  - Rujukan: PRD 15 OQ-02, OQ-03, OQ-05
  - Selesai bila: keputusan dicatat di PRD 15, task terdampak diperbarui
  - Bergantung: -

- [ ] **PROF-26** Tambah salinan `copy.ts` untuk Profil, Edit Profil, Pengaturan, Riwayat, dan Hapus akun
  - Rujukan: AGENTS.md 5, 10.7
  - Selesai bila: kunci diuji ada oleh `copy.test.ts` dan melewati ketiga skill bahasa
  - Bergantung: -

- [ ] **PROF-27** Tambah aksesibilitas layar Profil dan Pengaturan (peran, label, skala fon 1,3, urutan baca)
  - Rujukan: AGENTS.md 10.5, 9.8, 10.3
  - Selesai bila: `exposes accessibilityRole on every control` lulus untuk P1, P2, P3
  - Bergantung: PROF-08, PROF-10, PROF-14

- [ ] **PROF-28** Tambah navigasi Profil, Edit Profil, Pengaturan, Riwayat, Gallery, dan Hapus akun di `src/navigation/`
  - Rujukan: AGENTS.md 9.8, 7.1
  - Selesai bila: nama rute PascalCase terdefinisi di `routes.ts`, layar tidak menyimpan string rute sendiri
  - Bergantung: AUTH-02

---

## Tahap 13 sampai 15: Negative Case, Aksesibilitas, Lite Mode, Rilis

Menutup seluruh keadaan gagal, memenuhi aksesibilitas dan anggaran performa, lalu membangun APK dan menerapkan ke `kuvka-prod` sampai syarat lulus R6 terpenuhi.

### Tahap 13: Negative Case (NEG)

- [x] **NEG-01** Tulis uji pemetaan kode galat server ke kunci `copy.ts`
  - Rujukan: FR-NEG-04, AGENTS.md 9.7 (kode galat Inggris, teks di `copy.ts`), 10.8
  - Selesai bila: `maps every GameErrorCode to an existing copy key` dan `falls back to SERVER_ERROR copy for unknown code` lulus terhadap `ERROR_COPY_KEYS`
  - Bergantung: AUTH-06, UI-02
- [x] **NEG-02** Lengkapi teks negative case 10.8 di `copy.ts`
  - Rujukan: AGENTS.md 5, 10.8, 2 (aturan 6 sampai 8)
  - Selesai bila: semua teks utama dan aksi tabel 10.8 ada di `copy.ts` dengan nama konstanta Inggris; `copyStates.test.ts` memeriksa tiap baris tabel; tiap kalimat paling banyak dua istilah Inggris
  - Bergantung: UI-02
- [x] **NEG-03** Tulis uji dan perbaiki Error Boundary akar
  - Rujukan: FR-NEG-04, AGENTS.md 9.8, 10.8, layar N11
  - Selesai bila: `renders fallback with retry and home actions when a child throws` dan `resets after retry` lulus; kode galat kecil tampil di bawah layar; satu Kuvi kaget lembut
  - Bergantung: SETUP-26, AUTH-26
- [x] **NEG-04** Bangun komponen `NoticeCard` untuk layar galat penuh
  - Rujukan: AGENTS.md 10.8 (aturan negative case), 10.5; layar N2, N3, N11
  - Selesai bila: `NoticeCard` menerima pose maskot, judul, tombol utama, dan tombol teks; uji keadaan bawaan dan memuat lulus; tanpa gaya inline
  - Bergantung: UI-09, UI-11
- [x] **NEG-05** Bangun layar "Lagi nyiapin game kamu…" (N1)
  - Rujukan: AGENTS.md 10.4, 10.8; layar N1
  - Selesai bila: layar hero dengan Kuvi berpikir dan bilah memuat tampil selama sesi dipulihkan; `shows loading hero until session restored` lulus; tanpa timeout yang mengunci pemain
  - Bergantung: NEG-04, AUTH-08
- [x] **NEG-06** Bangun layar Login gagal (N2)
  - Rujukan: AGENTS.md 10.8; layar N2
  - Selesai bila: teks "Login-nya belum berhasil" dan tombol "Coba Masuk Lagi" tampil saat login batal atau gagal; `retries Google sign in on tap` lulus
  - Bergantung: NEG-04, AUTH-07
- [x] **NEG-07** Tulis hook `useNetworkStatus` di atas NetInfo
  - Rujukan: FR-NEG-01, AGENTS.md 9.8, 19.5
  - Selesai bila: `reports offline then online on NetInfo change` lulus dengan NetInfo tiruan; pembersihan langganan saat dilepas diuji
  - Bergantung: SETUP-15
- [x] **NEG-08** Sambungkan layar Luring (N3) dengan pulih otomatis
  - Rujukan: FR-NEG-01, AGENTS.md 10.8; layar N3
  - Selesai bila: layar Kuvi tidur "Kamu lagi offline" tampil saat luring; tombol "Coba Lagi" mencoba ulang tiap `OFFLINE_RETRY_INTERVAL_MS`; `returns to previous route when network is back` lulus
  - Bergantung: NEG-07, AUTH-25
- [x] **NEG-09** Tulis mesin penyambungan ulang `reconnectBackoff`
  - Rujukan: FR-NEG-02, NFR-RT-05, AGENTS.md 7.7, 19.5
  - Selesai bila: `waits 1, 2, 4 then 8 seconds and stays at 8` lulus memakai `getReconnectDelayMs`; mesin berhenti saat berhasil
  - Bergantung: ROOM-16
- [x] **NEG-10** Sambungkan snapshot `get_room_state` setelah channel pulih
  - Rujukan: FR-NEG-02, NFR-RT-03, AGENTS.md 7.7
  - Selesai bila: `fetches snapshot once after channel resubscribes` dan `ignores events with older round_no after snapshot` lulus; tanpa polling HTTP
  - Bergantung: NEG-09, ROOM-25
- [x] **NEG-11** Bangun banner "Koneksi terputus. Reconnecting…" (N4)
  - Rujukan: FR-NEG-02, AGENTS.md 10.8; layar N4
  - Selesai bila: spanduk di atas, isi layar meredup dan nonaktif, tombol "Keluar dari Room"; `disables answer cards while reconnecting` lulus; `role="status"`
  - Bergantung: NEG-10, UI-29
- [x] **NEG-12** Tulis pemilihan ulang ronde aktif setelah sambung ulang
  - Rujukan: FR-NEG-02, AGENTS.md 4.9
  - Selesai bila: `resumes from active round with remaining time from deadline_ms` lulus; jawaban yang sudah terkirim tidak dapat dikirim ulang
  - Bergantung: NEG-10, ENG-21
- [x] **NEG-13** Bangun spanduk "{nama} lagi away" dengan hitung mundur 30 detik (N8)
  - Rujukan: FR-NEG-03, AGENTS.md 4.9, 10.8; layar N8
  - Selesai bila: Kuvi berpikir dan hitung mundur dari `AWAY_GRACE_MS`; `shows away countdown when connected humans below threshold` lulus; tombol "Keluar dari Room"
  - Bergantung: ROOM-44, ENG-32
- [x] **NEG-14** Tulis uji aturan akhir pertandingan saat manusia terhubung kurang dari batas
  - Rujukan: FR-NEG-03, AGENTS.md 4.9
  - Selesai bila: `ends match after 30 seconds below two humans` dan `uses limit one for one human plus bots` lulus di `@game`
  - Bergantung: GAME-01
- [x] **NEG-15** Tangani pesan gagal gabung dan di-kick (N12)
  - Rujukan: AGENTS.md 10.8; layar N12
  - Selesai bila: pesan "Room-nya udah penuh", "Room-nya lagi dikunci", "Game-nya udah mulai", "Kamu di-kick dari Room", dan "Room nggak ketemu, cek lagi kodenya" tampil dengan aksi kembali ke beranda; satu uji per kode
  - Bergantung: NEG-01, ROOM-17
- [x] **NEG-16** Tangani batas laju `RATE_LIMITED` ("Pelan-pelan ya")
  - Rujukan: AGENTS.md 13, 10.8
  - Selesai bila: `locks join button for one minute after RATE_LIMITED` lulus; hitung mundur tidak memakai jam ponsel untuk keputusan server
  - Bergantung: NEG-01, DB-13
- [x] **NEG-17** Bangun daftar periksa "Belum bisa mulai nih" di lobi (N5)
  - Rujukan: AGENTS.md 4.10, 10.8; layar N5
  - Selesai bila: tiap syarat mulai menjadi butir yang terpenuhi atau belum; `disables start and lists unmet conditions` lulus memakai `MODE_RULES`
  - Bergantung: ROOM-33, GAME-01
- [x] **NEG-18** Tampilkan pilihan Room Settings yang tidak dapat dipakai (N6)
  - Rujukan: AGENTS.md 4.10 (aturan penerapan), 10.8; layar N6
  - Selesai bila: opsi nonaktif disertai alasan dari `MODE_RULES`; `disables bots option for modes without bots` lulus
  - Bergantung: ROOM-33
- [x] **NEG-19** Sempurnakan layar Gallery dan riwayat kosong (N9)
  - Rujukan: AGENTS.md 10.8; layar N9
  - Selesai bila: Kuvi tidur, "Belum ada gambar", tombol "Buat Room"; `shows empty state when first page has no items` lulus
  - Bergantung: NEG-04
- [x] **NEG-20** Pasang fallback gambar soal gagal dimuat
  - Rujukan: FR-NEG-05, AGENTS.md 7.11, 10.8; layar M1
  - Selesai bila: kotak `pink-100` polos tanpa teks tampil setelah `IMAGE_LOAD_TIMEOUT_MS` atau galat; `keeps choices tappable when image fails` lulus
  - Bergantung: UI-02
- [x] **NEG-21** Satukan alur konfirmasi aksi permanen
  - Rujukan: FR-NEG-06, AGENTS.md 10.8; layar N10, W7, W8
  - Selesai bila: `ConfirmDialog` memakai "Nggak Jadi" sebagai tombol utama dan tombol putih bergaris `danger` untuk aksi permanen; uji untuk hapus gambar, keluar game, hapus akun
  - Bergantung: UI-28
- [x] **NEG-22** Pastikan pesan otomatis memakai `role="status"` atau `role="alert"`
  - Rujukan: AGENTS.md 10.8 (aturan negative case), `LIVE_REGIONS`
  - Selesai bila: `uses alert role for errors and status role for banners` lulus untuk Banner, Toast, dan spanduk "Time's Up!"
  - Bergantung: UI-29, ENG-28
- [x] **NEG-23** Tulis uji baris galat paginasi dengan "Coba Lagi"
  - Rujukan: NFR-PAGE-01, AGENTS.md 9.9
  - Selesai bila: `keeps loaded pages and shows retry row when a page fails` lulus; `onEndReached` diabaikan selama panggilan berjalan
  - Bergantung: UI-02

### Tahap 14: Aksesibilitas, Lite Mode, Performa (A11Y)

- [ ] **A11Y-01** Tulis audit uji `accessibilityRole`, `accessibilityLabel`, `accessibilityState` komponen
  - Rujukan: NFR-A11Y-01, AGENTS.md 10.5 (aturan bersama)
  - Selesai bila: `exposes role, label and state for every interactive component` lulus untuk seluruh komponen di `src/components`
  - Bergantung: UI-09
- [ ] **A11Y-02** Perbaiki komponen yang gagal audit A11Y-01
  - Rujukan: NFR-A11Y-01, AGENTS.md 10.5
  - Selesai bila: tidak ada komponen interaktif tanpa role, label, dan state; audit A11Y-01 hijau
  - Bergantung: A11Y-01
- [ ] **A11Y-03** Tulis uji target sentuh 48 dp dan jarak 12 dp
  - Rujukan: NFR-A11Y-01, AGENTS.md 10.3, `MIN_TOUCH_TARGET_DP`
  - Selesai bila: `meets 48dp touch target and 12dp spacing` lulus untuk tombol, kartu jawaban, sakelar, ikon
  - Bergantung: A11Y-02
- [ ] **A11Y-04** Tulis uji kontras token WCAG AA
  - Rujukan: NFR-A11Y-01, AGENTS.md 10.2 (aturan palet terang), `CONTRAST_RATIO`
  - Selesai bila: `plum-900 and plum-600 pass AA on each surface token` lulus; teks putih dan teks pink ditolak oleh aturan ESLint
  - Bergantung: UI-01
- [ ] **A11Y-05** Pastikan status tidak hanya lewat warna
  - Rujukan: NFR-A11Y-01, AGENTS.md 10.3
  - Selesai bila: `shows icon and text for correct and incorrect states` lulus; keadaan Benar, Belum tepat, Ready, dan nyawa punya ikon serta teks
  - Bergantung: A11Y-02
- [ ] **A11Y-06** Terapkan `maxFontSizeMultiplier` 1,3 secara terpusat
  - Rujukan: NFR-A11Y-02, AGENTS.md 9.8, `MAX_FONT_SIZE_MULTIPLIER`
  - Selesai bila: satu komponen `AppText` memakai konstanta itu; `caps font scaling at 1.3` lulus; tidak ada `Text` mentah di layar
  - Bergantung: UI-01
- [ ] **A11Y-07** Uji tata letak soal panjang pada skala fon 1,3 (S1 sampai S4)
  - Rujukan: NFR-A11Y-02, AGENTS.md 10.9; layar S1, S2, S3, S4
  - Selesai bila: `renders longest study case without truncation at 1.3 scale` lulus untuk cerita 240, pertanyaan 140, opsi 90 karakter; area tengah bergulir
  - Bergantung: ENG-27, A11Y-06
- [ ] **A11Y-08** Uji tata letak S5 sampai S8 pada skala fon 1,3
  - Rujukan: NFR-A11Y-02, AGENTS.md 10.9; layar S5, S6, S7, S8
  - Selesai bila: Heart to Heart, hasil jawaban panjang, This or That 150 dp, dan tema adegan Doodle Date tidak terpotong; satu uji per layar
  - Bergantung: A11Y-06
- [ ] **A11Y-09** Bangun indikator "Geser buat lihat semua"
  - Rujukan: AGENTS.md 10.9 (aksesibilitas)
  - Selesai bila: indikator tampil di tepi bawah area gulir bila opsi masih di luar layar; `hides indicator when scrolled to end` lulus
  - Bergantung: ENG-27
- [ ] **A11Y-10** Atur urutan baca pembaca layar kartu soal
  - Rujukan: AGENTS.md 10.9, `QUESTION_READING_ORDER`
  - Selesai bila: `reads context then question then choices` lulus; waktu baca diumumkan lewat live region
  - Bergantung: ENG-27
- [ ] **A11Y-11** Tulis uji deteksi Lite Mode otomatis
  - Rujukan: NFR-PERF-02, AGENTS.md 19.4
  - Selesai bila: `enables lite mode at 3GB or less, year class 2018 or older, or reduce motion` lulus dengan `expo-device` dan `AccessibilityInfo` tiruan
  - Bergantung: UI-04
- [ ] **A11Y-12** Terapkan override Lite Mode Auto, On, Off dari Pengaturan
  - Rujukan: NFR-PERF-02, AGENTS.md 10.7, 19.4
  - Selesai bila: `override on and off beat detection` lulus; deteksi berjalan satu kali saat aplikasi dibuka
  - Bergantung: A11Y-11, PROF-01
- [ ] **A11Y-13** Sambungkan Lite Mode ke confetti, pantulan, maskot, transisi
  - Rujukan: AGENTS.md 19.4, `isDisabledInLite`
  - Selesai bila: `renders no confetti or mascot motion in lite mode` lulus; aturan gim, skor, tata letak tidak berubah
  - Bergantung: A11Y-11, UI-41
- [ ] **A11Y-14** Batasi kanvas pada 30 fps di Lite Mode
  - Rujukan: AGENTS.md 19.4, 19.7, `LITE_MODE_CANVAS_FPS`
  - Selesai bila: `selects 30 fps canvas loop in lite mode` lulus untuk Doodle Date dan Arcade Rush
  - Bergantung: A11Y-11
- [ ] **A11Y-15** Tulis `roundPayload.test.ts`
  - Rujukan: NFR-PERF-01, AGENTS.md 19.6
  - Selesai bila: `round.started stays within 1KB for quick and 2KB for study case at max lengths` lulus
  - Bergantung: GAME-01
- [ ] **A11Y-16** Pastikan `strokeValidator.test.ts` dan `botSimulator.test.ts` mencakup batas anggaran
  - Rujukan: NFR-PERF-01, AGENTS.md 19.6, 4.14
  - Selesai bila: batas 300 goresan, 4000 titik, 24 KB, dan `ARCADE_MAX_SCORE_PER_SECOND` dengan seed tetap diuji
  - Bergantung: DOODLE-01, BOT-01
- [ ] **A11Y-17** Tulis uji anggaran konstanta performa
  - Rujukan: NFR-PERF-01, AGENTS.md 19.2, `PERFORMANCE_BUDGET`
  - Selesai bila: `matches every value of section 19.2` lulus; 24 benda, 24 partikel, 12 SVG per layar, 50 baris per halaman, 1 koneksi
  - Bergantung: SETUP-09
- [ ] **A11Y-18** Terapkan `FlatList` dengan `FLATLIST_CONFIG` pada semua daftar
  - Rujukan: AGENTS.md 19.3, 9.5
  - Selesai bila: `uses initialNumToRender 4 and windowSize 5 with stable keyExtractor` lulus untuk riwayat, Gallery, kartu mode
  - Bergantung: UI-02
- [ ] **A11Y-19** Bungkus butir daftar dengan `React.memo`
  - Rujukan: AGENTS.md 9.8, 19.3
  - Selesai bila: `does not rerender list item when unrelated store slice changes` lulus; selector sempit dipakai
  - Bergantung: A11Y-18
- [ ] **A11Y-20** Pindahkan state cepat ke shared value
  - Rujukan: AGENTS.md 19.3
  - Selesai bila: bilah waktu memakai satu animasi `scaleX`; angka sisa waktu diperbarui sekali per detik; tidak ada setter state di perulangan frame
  - Bergantung: UI-26
- [ ] **A11Y-21** Jaga batas jumlah komponen dan SVG per layar
  - Rujukan: AGENTS.md 19.2
  - Selesai bila: `renders at most 12 svg components on each screen` lulus untuk layar utama
  - Bergantung: A11Y-17
- [ ] **A11Y-22** Rapikan visual akhir dengan kedua skill desain
  - Rujukan: AGENTS.md 2 (aturan 2 dan 3), 10.1, 10.6
  - Selesai bila: skill `high-end-visual-design` dan `design-taste-frontend` dimuat; selisih terhadap kanvas dicatat dan diperbaiki; token tetap dari `theme.ts`
  - Bergantung: A11Y-02

### Tahap 15: Rilis (REL)

- [ ] **REL-01** Tegaskan profil `eas.json` development, preview, production
  - Rujukan: AGENTS.md 12, 15 tahap 15
  - Selesai bila: `preview` menghasilkan APK, `production` terpisah; uji konfigurasi `eas profiles are defined` lulus
  - Bergantung: SETUP-18
- [ ] **REL-02** Tulis uji konfigurasi `app.config.ts` untuk rilis
  - Rujukan: NFR-COMPAT-01, AGENTS.md 9.8, 12
  - Selesai bila: `locks portrait and sets android minSdk for Android 8` dan `exposes only EXPO_PUBLIC variables` lulus
  - Bergantung: SETUP-16
- [ ] **REL-03** Buat skrip naik versi sebelum membagikan APK
  - Rujukan: AGENTS.md 12
  - Selesai bila: `bumps version and android versionCode` lulus; skrip tidak menyentuh berkas lain
  - Bergantung: REL-02
- [ ] **REL-04** Periksa advisor keamanan dan kinerja di `kuvka-dev` sebelum rilis
  - Rujukan: AGENTS.md 7.5, 16; DB-19
  - Selesai bila: MCP Supabase `get_advisors` tidak menyisakan temuan; hasil dicatat di laporan tahap
  - Bergantung: DB-19
- [ ] **REL-05** Terapkan migrasi ke `kuvka-prod` lewat MCP Supabase
  - Rujukan: AGENTS.md 12 (aturan deployment), 7.5
  - Selesai bila: semua migrasi tercatat di `list_migrations` pada `kuvka-prod`; region Singapore
  - Bergantung: DB-40, REL-04, DB-01
- [ ] **REL-06** Deploy Edge Function `game-engine` dan `delete-account` ke `kuvka-prod`
  - Rujukan: AGENTS.md 7.8, 12
  - Selesai bila: kedua fungsi aktif di `kuvka-prod`; `service_role` hanya sebagai rahasia fungsi
  - Bergantung: REL-05
- [ ] **REL-07** Jalankan advisor di `kuvka-prod` dan selesaikan temuan
  - Rujukan: AGENTS.md 7.5, 13
  - Selesai bila: advisor keamanan dan kinerja bersih; RLS aktif di semua tabel
  - Bergantung: REL-06
- [ ] **REL-08** Isi variabel lingkungan build produksi
  - Rujukan: AGENTS.md 12 (variabel lingkungan), 13; DEP-02, DEP-03
  - Selesai bila: empat variabel `EXPO_PUBLIC_` terisi di profil EAS; `.env.example` tanpa nilai; tidak ada rahasia di repositori
  - Bergantung: REL-05, DEP-02, DEP-03
- [ ] **REL-09** Bangun APK `preview` dan catat ukurannya
  - Rujukan: NFR-PERF-01, AGENTS.md 19.2
  - Selesai bila: `eas build --platform android --profile preview` menghasilkan APK per arsitektur di bawah 40 MB; ukuran dicatat
  - Bergantung: REL-08, REL-01
- [ ] **REL-10** Konfirmasi DEP-09: pemilik memeriksa perangkat acuan
  - Rujukan: DEP-09, AGENTS.md 19.1, 19.6
  - Selesai bila: pemilik melaporkan waktu buka di bawah 3 detik, kelancaran 60 fps (30 pada Lite Mode), dan ukuran APK pada ponsel RAM 2 GB
  - Bergantung: REL-09
- [ ] **REL-11** Konfirmasi OQ-07: build iOS dikerjakan atau tidak
  - Rujukan: OQ-07, AGENTS.md 12
  - Selesai bila: keputusan pemilik dicatat; bila tidak, hanya Android; tanpa task iOS dibuat
  - Bergantung: -
- [ ] **REL-12** Konfirmasi OQ-08 dan OQ-06: angka awal dan target metrik
  - Rujukan: OQ-06, OQ-08, PRD 5
  - Selesai bila: pemilik menyetujui atau menyetel waktu baca, peluang Study Case, tingkat bot, nilai arcade, dan target metrik
  - Bergantung: REL-10
- [ ] **REL-13** Catat status aset `placeholder` untuk diganti sebelum rilis publik
  - Rujukan: AGENTS.md 18.1, 18.2
  - Selesai bila: `ASSETS.md` memuat daftar aset berstatus `placeholder` dengan rencana ganti; APK hanya dibagikan ke penguji dikenal
  - Bergantung: DOC-01
- [ ] **REL-14** Periksa Definisi Selesai tahap 1 sampai 15
  - Rujukan: AGENTS.md 16
  - Selesai bila: seluruh butir bagian 16 dicentang; tidak ada `console.log`, `any`, kode mati, atau web request; suite uji dan `npm run lint` serta `typecheck` hijau
  - Bergantung: REL-07, A11Y-22
- [ ] **REL-15** Verifikasi syarat lulus R6
  - Rujukan: PRD 6 (R6), NFR-PERF-01, NFR-PERF-02
  - Selesai bila: Lite Mode, aksesibilitas, seluruh negative case, dan APK ke `kuvka-prod` terbukti; anggaran terpenuhi pada perangkat acuan
  - Bergantung: REL-10, REL-14, NEG-23, A11Y-21
- [ ] **REL-16** Perbarui TASK.md dan laporan akhir rilis
  - Rujukan: AGENTS.md 17, 2 (aturan 6 sampai 8)
  - Selesai bila: semua kotak tahap 13 sampai 15 dicentang; laporan memuat asumsi, risiko, dan bagian belum teruji; lewat `/stop-slop`
  - Bergantung: REL-15
- [x] **REL-17** Tambahkan PWA lintas OS (Android, Linux, iOS, Windows, macOS), SEO lengkap (`robots.txt`, `sitemap.xml`, `llms.txt`, meta/OG/JSON-LD), dan logo tab browser (`favicon.svg` & `favicon.ico`)
  - Rujukan: AGENTS.md 10.6; Kuvka Mobile UI UX v2
  - Selesai bila: `public/index.html`, `public/manifest.json`, `public/sw.js`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/favicon.svg`, `public/icons/*`, `public/og-image.png`, `src/app/+html.tsx`, dan `registerServiceWorker.ts` tersedia; `npx expo export --platform web` menghasilkan `dist/` bersih dengan `favicon.ico` + SEO/PWA dan `registerServiceWorker.test.ts` lulus
  - Bergantung: SETUP-16, SETUP-25

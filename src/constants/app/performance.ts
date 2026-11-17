// Spesifikasi perangkat acuan kelas pemula.
export const REFERENCE_DEVICE = {
  ramGb: 2,
  cpuCores: 4,
  screenHeightPx: 720,
  minAndroidVersion: 8,
  network: 'fast 3G or weak 4G',
} as const;

// Anggaran performa dari bagian 19.2.
export const PERFORMANCE_BUDGET = {
  apkSizeMbPerArch: 40,
  coldStartSeconds: 3,
  maxComponentsPerScreen: 150,
  roundStartedPayloadQuickKb: 1,
  roundStartedPayloadStudyCaseKb: 2,
  strokeDataKb: 24,
  maxQueriesPerRpc: 4,
  arcadeRealtimeSendIntervalMs: 2000,
  maxActiveHeartCatchObjects: 24,
  maxConfettiParticles: 24,
  maxSvgComponentsPerScreen: 12,
} as const;

// Target frame per detik normal dan pada Lite Mode.
export const TARGET_FPS = {
  normal: 60,
  lite: 30,
} as const;

// Ambang deteksi otomatis Lite Mode.
export const LITE_MODE_THRESHOLDS = {
  maxMemoryGb: 3,
  maxDeviceYearClass: 2018,
} as const;

// Byte per gigabyte untuk membaca memori perangkat.
export const BYTES_PER_GB = 1024 * 1024 * 1024;

// Pengaturan FlatList untuk daftar panjang.
export const FLATLIST_CONFIG = {
  initialNumToRender: 4,
  windowSize: 5,
} as const;

// Anggaran tambahan: baris per panggilan halaman dan koneksi WebSocket per klien.
export const TRANSPORT_BUDGET = {
  maxRowsPerPageCall: 50,
  websocketConnectionsPerClient: 1,
} as const;

// Ritme pengiriman skor arcade dan pembaruan HUD.
export const ARCADE_SUBMIT = {
  periodicSubmitMs: 10000,
  broadcastIntervalMs: 2000,
  hudUpdateMaxPerSecond: 4,
} as const;

// Langkah tetap simulasi arcade, batas selisih frame, dan ukuran arena.
export const ARCADE_LOOP = {
  fixedStepSeconds: 1 / 60,
  maxFrameDeltaMs: 100,
  arenaWidthUnits: 360,
  arenaHeightUnits: 540,
  objectPoolSize: 24,
} as const;

// Durasi animasi standar dalam milidetik.
export const ANIMATION_DURATION_MS = {
  min: 150,
  max: 250,
  pressScale: 150,
} as const;

// Jeda minimal antarkedipan maskot dalam milidetik.
export const MASCOT_BLINK_MIN_INTERVAL_MS = 3000;

// Interval pembaruan angka sisa waktu dalam milidetik.
export const COUNTDOWN_TEXT_INTERVAL_MS = 1000;

// Hasil deteksi Lite Mode dari memori, tahun kelas, dan kurangi gerak. O(1)
export function shouldEnableLiteMode(
  memoryBytes: number | null,
  yearClass: number | null,
  isReduceMotion: boolean,
): boolean {
  const isLowMemory =
    memoryBytes !== null && memoryBytes / BYTES_PER_GB <= LITE_MODE_THRESHOLDS.maxMemoryGb;
  const isOldDevice = yearClass !== null && yearClass <= LITE_MODE_THRESHOLDS.maxDeviceYearClass;
  return isLowMemory || isOldDevice || isReduceMotion;
}

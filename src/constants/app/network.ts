// Transport kejadian langsung: WebSocket (WSS) lewat Supabase Realtime, tanpa polling.
export const REALTIME_TRANSPORT = 'websocket' as const;

// Jumlah koneksi WebSocket per klien, dibagi semua channel.
export const MAX_WEBSOCKET_CONNECTIONS = 1;

// Transport lain yang dilarang untuk menunggu kejadian.
export const FORBIDDEN_REALTIME_TRANSPORTS = [
  'polling',
  'long-polling',
  'sse',
  'raw-websocket',
] as const;

// Interval heartbeat ke server dalam milidetik.
export const HEARTBEAT_INTERVAL_MS = 10000;

// Jeda berurutan penyambungan ulang Realtime dalam milidetik.
export const RECONNECT_DELAYS_MS = [1000, 2000, 4000, 8000] as const;

// Tenggat tanpa event sebelum klien mengambil snapshot, dalam milidetik.
export const SNAPSHOT_AFTER_NO_EVENT_MS = 2000;

// Pemain dianggap terhubung bila last_seen_at lebih muda dari batas ini.
export const PLAYER_CONNECTED_WITHIN_MS = 25000;

// Pertandingan berakhir bila manusia terhubung kurang dari batas selama durasi ini.
export const AWAY_GRACE_MS = 30000;

// Kejadian siklus hidup aplikasi yang memengaruhi koneksi.
export const LIFECYCLE_EVENTS = {
  foreground: { stopsHeartbeat: false, fetchesSnapshot: true },
  background: { stopsHeartbeat: true, fetchesSnapshot: false },
  channelReconnected: { stopsHeartbeat: false, fetchesSnapshot: true },
} as const;

// Tipe kejadian siklus hidup.
export type LifecycleEvent = keyof typeof LIFECYCLE_EVENTS;

// Asumsi: batas waktu panggilan RPC dan Edge Function dalam milidetik.
export const REQUEST_TIMEOUT_MS = 10000;

// Asumsi: batas waktu pemuatan gambar R2 dalam milidetik.
export const IMAGE_LOAD_TIMEOUT_MS = 8000;

// Asumsi: batas waktu menyambung channel Realtime dalam milidetik.
export const CHANNEL_JOIN_TIMEOUT_MS = 10000;

// Asumsi: interval mencoba lagi saat luring dalam milidetik.
export const OFFLINE_RETRY_INTERVAL_MS = 5000;

// Asumsi: jumlah maksimum percobaan ulang RPC idempoten.
export const MAX_RPC_RETRIES = 2;

// Kunci pesan status jaringan NetInfo yang dipakai aplikasi.
export const NET_INFO_STATES = {
  online: 'ONLINE',
  offline: 'OFFLINE',
  unreachable: 'UNREACHABLE',
} as const;

// Tipe status jaringan aplikasi.
export type NetworkState = (typeof NET_INFO_STATES)[keyof typeof NET_INFO_STATES];

// Kode pesan netInfo ke status aplikasi: terhubung tapi internet tak terjangkau dianggap luring.
export const NET_INFO_CODES = {
  connectedReachable: NET_INFO_STATES.online,
  connectedUnreachable: NET_INFO_STATES.unreachable,
  disconnected: NET_INFO_STATES.offline,
} as const;

// Ambil jeda sambung ulang untuk percobaan ke-n, berhenti di jeda terakhir. O(1)
export function getReconnectDelayMs(attempt: number): number {
  const lastIndex = RECONNECT_DELAYS_MS.length - 1;
  return RECONNECT_DELAYS_MS[Math.min(Math.max(attempt, 0), lastIndex)] ?? 0;
}

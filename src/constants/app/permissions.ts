// Kunci izin expo-media-library untuk menyimpan gambar ke galeri ponsel.
export const MEDIA_LIBRARY_PERMISSION = {
  module: 'expo-media-library',
  accessPrivileges: 'writeOnly',
  isWriteOnly: true,
} as const;

// Status izin yang dikenali aplikasi.
export const PERMISSION_STATUSES = ['UNDETERMINED', 'GRANTED', 'DENIED', 'BLOCKED'] as const;

// Tipe status izin.
export type PermissionStatus = (typeof PERMISSION_STATUSES)[number];

// Langkah alur simpan gambar pada layar W9.
export const SAVE_IMAGE_FLOW = [
  'CHECK_PERMISSION',
  'SHOW_RATIONALE',
  'REQUEST_PERMISSION',
  'RENDER_SNAPSHOT',
  'SAVE_TO_LIBRARY',
  'SHOW_SUCCESS',
] as const;

// Tipe langkah alur simpan gambar.
export type SaveImageStep = (typeof SAVE_IMAGE_FLOW)[number];

// Format berkas hasil simpan gambar.
export const SAVED_IMAGE_FORMAT = 'png';

// Aksi berikutnya menurut status izin. O(1)
export function getNextSaveStep(status: PermissionStatus): SaveImageStep {
  return status === 'GRANTED' ? 'RENDER_SNAPSHOT' : 'SHOW_RATIONALE';
}

// Apakah izin masih dapat diminta lewat dialog sistem. O(1)
export function canRequestPermission(status: PermissionStatus): boolean {
  return status === 'UNDETERMINED' || status === 'DENIED';
}

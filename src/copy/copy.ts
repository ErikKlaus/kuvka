import { COPY_FLOW } from './copyFlow.ts';
import { COPY_STATES } from './copyStates.ts';

// Satu pintu untuk semua teks antarmuka: alur utama dan keadaan gagal
export const COPY = { ...COPY_FLOW, ...COPY_STATES } as const;

export type Copy = typeof COPY;

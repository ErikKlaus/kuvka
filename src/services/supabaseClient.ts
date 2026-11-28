import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

import { readSupabaseEnv } from '@constants/app/env';
import { encryptedStorage } from './encryptedStorage';

type PublicEnvInput = Parameters<typeof readSupabaseEnv>[0];

let cachedClient: SupabaseClient | null = null;

// Buat satu klien Supabase dengan sesi terenkripsi dan satu koneksi WebSocket Realtime. O(1)
export function createSupabaseClient(envInput?: PublicEnvInput): SupabaseClient {
  const env = readSupabaseEnv(envInput);
  return createClient(env.supabaseUrl, env.supabasePublishableKey, {
    auth: {
      storage: encryptedStorage,
      flowType: 'pkce',
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
}

// Ambil instansi tunggal klien Supabase di seluruh aplikasi. O(1)
export function getSupabaseClient(envInput?: PublicEnvInput): SupabaseClient {
  if (!cachedClient) {
    cachedClient = createSupabaseClient(envInput);
  }
  return cachedClient;
}

// Reset instansi cache khusus untuk pengujian unit. O(1)
export function resetSupabaseClientForTest(): void {
  cachedClient = null;
}

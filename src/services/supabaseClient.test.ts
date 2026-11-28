import { getSupabaseClient, resetSupabaseClientForTest } from './supabaseClient';

const VALID_ENV = {
  supabaseUrl: 'https://demo.supabase.co',
  supabasePublishableKey: 'sb_publishable_demo_key',
  assetBaseUrl: 'https://assets.kuvka.app',
  googleWebClientId: 'google-client-id',
};

describe('supabaseClient', () => {
  beforeEach(() => {
    resetSupabaseClientForTest();
  });

  it('reads config from readPublicEnv and returns a single client instance', () => {
    const first = getSupabaseClient(VALID_ENV);
    const second = getSupabaseClient(VALID_ENV);
    expect(first).toBe(second);
  });

  it('tidak memblokir klien saat aset dan Google client id belum diisi', () => {
    resetSupabaseClientForTest();
    expect(() =>
      getSupabaseClient({
        supabaseUrl: 'https://demo.supabase.co',
        supabasePublishableKey: 'sb_publishable_demo_key',
        assetBaseUrl: '',
        googleWebClientId: '',
      }),
    ).not.toThrow();
  });

  it('throws when required env vars are missing', () => {
    expect(() =>
      getSupabaseClient({
        supabaseUrl: '',
        supabasePublishableKey: '',
        assetBaseUrl: '',
        googleWebClientId: '',
      }),
    ).toThrow(/EXPO_PUBLIC_SUPABASE_URL/);
  });
});

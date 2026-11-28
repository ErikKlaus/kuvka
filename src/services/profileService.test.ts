import { getOwnProfile } from './profileService';
import type { ProfileClientLike } from './profileService';

describe('profileService', () => {
  it('membaca profil pengguna dari tabel profiles', async () => {
    const client: ProfileClientLike = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({
              data: {
                id: 'u1',
                display_name: 'Nadia',
                avatar_color: 'pink',
                created_at: '2026-11-01T00:00:00Z',
              },
              error: null,
            }),
          }),
        }),
      }),
    };

    const profile = await getOwnProfile(client, 'u1');
    expect(profile).toEqual({
      id: 'u1',
      displayName: 'Nadia',
      avatarColor: 'pink',
      createdAt: '2026-11-01T00:00:00Z',
    });
  });

  it('mengembalikan null bila profil belum ditemukan', async () => {
    const client: ProfileClientLike = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: null, error: null }),
          }),
        }),
      }),
    };

    await expect(getOwnProfile(client, 'missing')).resolves.toBeNull();
  });
});

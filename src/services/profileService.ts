import { toAppError } from './appError';

export interface UserProfile {
  readonly id: string;
  readonly displayName: string;
  readonly avatarColor: string;
  readonly createdAt: string;
}

export interface ProfileClientLike {
  readonly from: (table: 'profiles') => {
    readonly select: (columns: string) => {
      readonly eq: (
        column: string,
        value: string,
      ) => {
        readonly maybeSingle: () => Promise<{
          data: {
            id: string;
            display_name: string;
            avatar_color: string;
            created_at: string;
          } | null;
          error: unknown;
        }>;
      };
    };
  };
}

// Baca profil milik pengguna yang sedang login dari tabel profiles.
export async function getOwnProfile(
  client: ProfileClientLike,
  userId: string,
): Promise<UserProfile | null> {
  const { data, error } = await client
    .from('profiles')
    .select('id, display_name, avatar_color, created_at')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw toAppError(error);
  }
  if (!data) {
    return null;
  }
  return {
    id: data.id,
    displayName: data.display_name,
    avatarColor: data.avatar_color,
    createdAt: data.created_at,
  };
}

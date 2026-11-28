-- Fungsi bantu RLS, kebijakan select per tabel, kebijakan realtime.messages, dan trigger auth.users.

-- Memeriksa apakah pemain yang sedang login merupakan anggota room terkait.
create or replace function public.is_room_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.room_players rp
    where rp.room_id = p_room_id
      and rp.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_room_member(uuid) from public;
grant execute on function public.is_room_member(uuid) to authenticated;

-- Memeriksa apakah pemain yang sedang login berada pada tim tertentu di room terkait.
create or replace function public.is_team_member(p_room_id uuid, p_team text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.room_players rp
    where rp.room_id = p_room_id
      and rp.user_id = (select auth.uid())
      and rp.team = p_team
  );
$$;

revoke all on function public.is_team_member(uuid, text) from public;
grant execute on function public.is_team_member(uuid, text) to authenticated;

-- Pemain hanya membaca profilnya sendiri dan profil teman satu room.
create policy profiles_select_own_or_roommate
  on public.profiles
  for select
  to authenticated
  using (
    id = (select auth.uid())
    or exists (
      select 1
      from public.room_players me
      join public.room_players other on other.room_id = me.room_id
      where me.user_id = (select auth.uid())
        and other.user_id = profiles.id
    )
  );

-- Semua pemain yang sudah login boleh membaca daftar kategori.
create policy categories_select_authenticated
  on public.categories
  for select
  to authenticated
  using (true);

-- Hanya anggota room yang dapat membaca baris rooms, room_players, dan drawings.
create policy rooms_select_member
  on public.rooms
  for select
  to authenticated
  using (public.is_room_member(id));

create policy room_players_select_member
  on public.room_players
  for select
  to authenticated
  using (public.is_room_member(room_id));

create policy drawings_select_member
  on public.drawings
  for select
  to authenticated
  using (public.is_room_member(room_id));

-- Menyisipkan baris profiles otomatis saat pengguna baru masuk lewat Google tanpa foto profil.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_raw_name text;
  v_first_name text;
begin
  v_raw_name := coalesce(
    new.raw_user_meta_data ->> 'given_name',
    split_part(coalesce(new.raw_user_meta_data ->> 'full_name', ''), ' ', 1),
    'Pemain'
  );
  v_first_name := left(nullif(btrim(v_raw_name), ''), 20);
  if v_first_name is null then
    v_first_name := 'Pemain';
  end if;

  insert into public.profiles (id, display_name, avatar_color)
  values (new.id, v_first_name, 'pink')
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Policy channel privat Realtime untuk room:{room_id} dan room:{room_id}:team:{team}.
do $$
begin
  if exists (
    select 1
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'realtime' and c.relname = 'messages'
  ) then
    execute $pol$
      create policy kuvka_room_channel_select
        on realtime.messages
        for select
        to authenticated
        using (
          (
            topic ~ '^room:[0-9a-f-]{36}$'
            and public.is_room_member(substring(topic from 6 for 36)::uuid)
          )
          or (
            topic ~ '^room:[0-9a-f-]{36}:team:[AB]$'
            and public.is_team_member(
              substring(topic from 6 for 36)::uuid,
              right(topic, 1)
            )
          )
        )
    $pol$;

    execute $pol$
      create policy kuvka_room_channel_insert
        on realtime.messages
        for insert
        to authenticated
        with check (
          topic ~ '^room:[0-9a-f-]{36}$'
          and public.is_room_member(substring(topic from 6 for 36)::uuid)
        )
    $pol$;
  end if;
end;
$$;

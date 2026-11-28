-- 5 RPC siklus hidup room: create_room, join_room, leave_room, kick_player, remove_bot.
-- Jalankan sekali di Supabase Dashboard -> SQL Editor (atau `supabase db push`).

-- Membuat room baru berkode 6 karakter, membersihkan room tak selesai > 2 jam, dan menjadikan pemanggil Host.
create or replace function public.create_room(p_mode text default 'SPEED_BATTLE')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_room_id uuid;
  v_i integer;
  v_attempt integer := 0;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  -- Bersihkan room tak selesai berumur lebih dari 2 jam.
  delete from public.rooms
  where status <> 'FINISHED'
    and created_at < now() - interval '2 hours';

  loop
    v_attempt := v_attempt + 1;
    v_code := '';
    for v_i in 1..6 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;

    begin
      insert into public.rooms (code, host_id, mode)
      values (v_code, v_uid, coalesce(p_mode, 'SPEED_BATTLE'))
      returning id into v_room_id;
      exit;
    exception when unique_violation then
      if v_attempt >= 10 then
        raise exception 'SERVER_ERROR';
      end if;
    end;
  end loop;

  insert into public.room_players (room_id, user_id, is_ready)
  values (v_room_id, v_uid, true);

  return public.get_room_state(v_room_id);
end;
$$;

revoke all on function public.create_room(text) from public, anon;
grant execute on function public.create_room(text) to authenticated;

-- Bergabung ke room dengan batas laju 10/menit, kunci baris rooms, dan penggantian bot terakhir bila penuh.
create or replace function public.join_room(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_clean text := upper(btrim(coalesce(p_code, '')));
  v_recent integer;
  v_room record;
  v_count integer;
  v_last_bot uuid;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  insert into public.join_rate_limits (user_id) values (v_uid);
  select count(*)::int
  into v_recent
  from public.join_rate_limits
  where user_id = v_uid
    and attempted_at > now() - interval '1 minute';

  if v_recent > 10 then
    raise exception 'RATE_LIMITED';
  end if;

  if v_clean !~ '^[A-HJ-NP-Z2-9]{6}$' then
    raise exception 'INVALID_ROOM_CODE';
  end if;

  select id, status, is_locked
  into v_room
  from public.rooms
  where code = v_clean
  for update;

  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;

  -- Anggota lama selalu diizinkan menyambung ulang meski Lock Room aktif.
  if exists (select 1 from public.room_players where room_id = v_room.id and user_id = v_uid) then
    update public.room_players
    set last_seen_at = now()
    where room_id = v_room.id and user_id = v_uid;
    return public.get_room_state(v_room.id);
  end if;

  if v_room.status <> 'LOBBY' then
    raise exception 'ROOM_STARTED';
  end if;

  if v_room.is_locked then
    raise exception 'ROOM_LOCKED';
  end if;

  select count(*)::int into v_count from public.room_players where room_id = v_room.id;
  if v_count >= 4 then
    select id
    into v_last_bot
    from public.room_players
    where room_id = v_room.id and bot_name is not null
    order by joined_at desc
    limit 1;

    if v_last_bot is null then
      raise exception 'ROOM_FULL';
    end if;

    delete from public.room_players where id = v_last_bot;
  end if;

  insert into public.room_players (room_id, user_id, is_ready)
  values (v_room.id, v_uid, false);

  return public.get_room_state(v_room.id);
end;
$$;

revoke all on function public.join_room(text) from public, anon;
grant execute on function public.join_room(text) to authenticated;

-- Keluar dari room dan pindahkan Host ke pemain manusia yang bergabung paling awal bila perlu.
create or replace function public.leave_room(p_room_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_host_id uuid;
  v_next_host uuid;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select host_id into v_host_id from public.rooms where id = p_room_id for update;
  if not found then
    return;
  end if;

  delete from public.room_players where room_id = p_room_id and user_id = v_uid;

  if v_host_id = v_uid then
    select user_id
    into v_next_host
    from public.room_players
    where room_id = p_room_id and user_id is not null
    order by joined_at asc
    limit 1;

    if v_next_host is null then
      delete from public.rooms where id = p_room_id;
    else
      update public.rooms set host_id = v_next_host where id = p_room_id;
    end if;
  end if;
end;
$$;

revoke all on function public.leave_room(uuid) from public, anon;
grant execute on function public.leave_room(uuid) to authenticated;

-- Mengeluarkan pemain lain dari lobi oleh Host.
create or replace function public.kick_player(p_room_id uuid, p_player_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_room record;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select host_id, status into v_room from public.rooms where id = p_room_id for update;
  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;
  if v_room.host_id <> v_uid then
    raise exception 'NOT_HOST';
  end if;
  if v_room.status <> 'LOBBY' then
    raise exception 'ROOM_STARTED';
  end if;

  delete from public.room_players
  where id = p_player_id and room_id = p_room_id and coalesce(user_id, gen_random_uuid()) <> v_uid;
end;
$$;

revoke all on function public.kick_player(uuid, uuid) from public, anon;
grant execute on function public.kick_player(uuid, uuid) to authenticated;

-- Menghapus bot dari lobi oleh Host.
create or replace function public.remove_bot(p_room_id uuid, p_player_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_host_id uuid;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select host_id into v_host_id from public.rooms where id = p_room_id for update;
  if v_host_id <> v_uid then
    raise exception 'NOT_HOST';
  end if;

  delete from public.room_players
  where id = p_player_id and room_id = p_room_id and bot_name is not null;
end;
$$;

revoke all on function public.remove_bot(uuid, uuid) from public, anon;
grant execute on function public.remove_bot(uuid, uuid) to authenticated;

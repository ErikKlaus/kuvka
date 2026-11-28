-- RPC lobi dan room: create_room, join_room, leave_room, kick_player, select_team, set_ready, add_bot, remove_bot, heartbeat, get_room_state, reset_room.

-- Mengembalikan snapshot room lengkap (pengaturan, pemain, status, jumlah soal) tanpa kunci jawaban.
create or replace function public.get_room_state(p_room_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_room record;
  v_players jsonb;
  v_available integer := 0;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  if not public.is_room_member(p_room_id) then
    raise exception 'NOT_MEMBER';
  end if;

  select
    r.id, r.code, r.host_id, r.mode, r.category_id, r.status, r.round_no,
    r.total_rounds, r.answer_seconds, r.difficulty, r.lives, r.bot_level,
    r.is_locked, r.question_style, r.answers_open_at, r.deadline_at
  into v_room
  from public.rooms r
  where r.id = p_room_id;

  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', rp.id,
        'userId', rp.user_id,
        'displayName', coalesce(p.display_name, rp.bot_name),
        'avatarColor', coalesce(p.avatar_color, 'periwinkle'),
        'isBot', (rp.bot_name is not null),
        'team', rp.team,
        'score', rp.score,
        'lives', rp.lives,
        'isReady', rp.is_ready,
        'lastSeenAtMs', floor(extract(epoch from rp.last_seen_at) * 1000)
      )
      order by rp.joined_at asc
    ),
    '[]'::jsonb
  )
  into v_players
  from public.room_players rp
  left join public.profiles p on p.id = rp.user_id
  where rp.room_id = p_room_id;

  select count(*)::int
  into v_available
  from public.list_playable_question_ids(v_room.category_id, v_room.question_style, v_room.difficulty);

  return jsonb_build_object(
    'roomId', v_room.id,
    'code', v_room.code,
    'hostId', v_room.host_id,
    'status', v_room.status,
    'roundNo', v_room.round_no,
    'settings', jsonb_build_object(
      'mode', v_room.mode,
      'category', (select slug from public.categories where id = v_room.category_id),
      'rounds', v_room.total_rounds,
      'roundTime', v_room.answer_seconds,
      'answerTime', v_room.answer_seconds,
      'questionStyle', v_room.question_style,
      'difficulty', v_room.difficulty,
      'lives', v_room.lives,
      'bots', (select count(*)::int from public.room_players where room_id = p_room_id and bot_name is not null),
      'botLevel', v_room.bot_level,
      'lockRoom', v_room.is_locked
    ),
    'players', v_players,
    'availableQuestions', v_available
  );
end;
$$;

revoke all on function public.get_room_state(uuid) from public, anon;
grant execute on function public.get_room_state(uuid) to authenticated;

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

-- Memilih tim A atau B di lobi dengan batas maksimal 2 anggota per tim.
create or replace function public.select_team(p_room_id uuid, p_team text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_status text;
  v_team_count integer;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;
  if p_team not in ('A', 'B') then
    raise exception 'INVALID_SETTINGS';
  end if;

  select status into v_status from public.rooms where id = p_room_id for update;
  if v_status <> 'LOBBY' then
    raise exception 'ROOM_STARTED';
  end if;

  select count(*)::int
  into v_team_count
  from public.room_players
  where room_id = p_room_id and team = p_team and coalesce(user_id, gen_random_uuid()) <> v_uid;

  if v_team_count >= 2 then
    raise exception 'ROOM_FULL';
  end if;

  update public.room_players
  set team = p_team
  where room_id = p_room_id and user_id = v_uid;
end;
$$;

revoke all on function public.select_team(uuid, text) from public, anon;
grant execute on function public.select_team(uuid, text) to authenticated;

-- Mengubah status Ready pemain saat room berstatus LOBBY.
create or replace function public.set_ready(p_room_id uuid, p_is_ready boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_status text;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select status into v_status from public.rooms where id = p_room_id for update;
  if v_status <> 'LOBBY' then
    raise exception 'ROOM_STARTED';
  end if;

  update public.room_players
  set is_ready = coalesce(p_is_ready, false)
  where room_id = p_room_id and user_id = v_uid;
end;
$$;

revoke all on function public.set_ready(uuid, boolean) from public, anon;
grant execute on function public.set_ready(uuid, boolean) to authenticated;

-- Menambahkan satu bot (Mochi, Peach, Bobo) oleh Host pada mode yang mengizinkan bot.
create or replace function public.add_bot(p_room_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_room record;
  v_total integer;
  v_bots integer;
  v_name text;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select host_id, status, mode into v_room from public.rooms where id = p_room_id for update;
  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;
  if v_room.host_id <> v_uid then
    raise exception 'NOT_HOST';
  end if;
  if v_room.status <> 'LOBBY' then
    raise exception 'ROOM_STARTED';
  end if;
  if v_room.mode not in ('SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM', 'ARCADE_RUSH') then
    raise exception 'BOTS_NOT_ALLOWED';
  end if;

  select count(*)::int, count(*) filter (where bot_name is not null)::int
  into v_total, v_bots
  from public.room_players
  where room_id = p_room_id;

  if v_total >= 4 or v_bots >= 3 then
    raise exception 'ROOM_FULL';
  end if;

  select candidate
  into v_name
  from unnest(array['Mochi', 'Peach', 'Bobo']) as candidate
  where not exists (
    select 1 from public.room_players rp
    where rp.room_id = p_room_id and rp.bot_name = candidate
  )
  limit 1;

  insert into public.room_players (room_id, bot_name, is_ready)
  values (p_room_id, coalesce(v_name, 'Mochi'), true);
end;
$$;

revoke all on function public.add_bot(uuid) from public, anon;
grant execute on function public.add_bot(uuid) to authenticated;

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

-- Memperbarui last_seen_at pemain di room aktif.
create or replace function public.heartbeat(p_room_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  update public.room_players
  set last_seen_at = now()
  where room_id = p_room_id and user_id = v_uid;
end;
$$;

revoke all on function public.heartbeat(uuid) from public, anon;
grant execute on function public.heartbeat(uuid) to authenticated;

-- Mengembalikan room FINISHED ke LOBBY dengan skor nol untuk tombol Main Lagi (Host saja).
create or replace function public.reset_room(p_room_id uuid)
returns jsonb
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

  select host_id, status, lives into v_room from public.rooms where id = p_room_id for update;
  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;
  if v_room.host_id <> v_uid then
    raise exception 'NOT_HOST';
  end if;
  if v_room.status <> 'FINISHED' then
    raise exception 'STATUS_CONFLICT';
  end if;

  update public.rooms
  set status = 'LOBBY',
      round_no = 0,
      answers_open_at = null,
      deadline_at = null,
      question_ids = '[]'::jsonb,
      finished_at = null
  where id = p_room_id;

  update public.room_players
  set score = 0,
      lives = v_room.lives,
      is_ready = (bot_name is not null or user_id = v_uid)
  where room_id = p_room_id;

  return public.get_room_state(p_room_id);
end;
$$;

revoke all on function public.reset_room(uuid) from public, anon;
grant execute on function public.reset_room(uuid) to authenticated;

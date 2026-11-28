-- Menambahkan dukungan Multi-Mode Playlist (mode_queue) pada rooms, apply_settings, get_room_state, dan RPC advance_next_mode.
alter table public.rooms
  add column if not exists mode_queue text[] not null default '{}';

-- Memperbarui apply_settings untuk menerima p_mode_queue opsional (default kosong).
create or replace function public.apply_settings(
  p_room_id uuid,
  p_mode text,
  p_category_id uuid,
  p_total_rounds integer,
  p_answer_seconds integer,
  p_question_style text,
  p_difficulty text,
  p_lives smallint,
  p_bot_level text,
  p_is_locked boolean,
  p_mode_queue text[] default '{}'
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_updated integer;
begin
  update public.rooms
  set mode = p_mode,
      category_id = p_category_id,
      total_rounds = p_total_rounds,
      answer_seconds = p_answer_seconds,
      question_style = p_question_style,
      difficulty = p_difficulty,
      lives = p_lives,
      bot_level = p_bot_level,
      is_locked = p_is_locked,
      mode_queue = coalesce(p_mode_queue, '{}')
  where id = p_room_id
    and status = 'LOBBY';

  get diagnostics v_updated = row_count;

  if v_updated > 0 and p_mode not in ('SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM', 'ARCADE_RUSH') then
    delete from public.room_players
    where room_id = p_room_id and bot_name is not null;
  end if;

  return v_updated > 0;
end;
$$;

revoke all on function public.apply_settings(uuid, text, uuid, integer, integer, text, text, smallint, text, boolean, text[]) from public, anon, authenticated;
grant execute on function public.apply_settings(uuid, text, uuid, integer, integer, text, text, smallint, text, boolean, text[]) to service_role;

-- Memperbarui get_room_state agar menyertakan settings.modeQueue.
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
    r.id, r.code, r.host_id, r.mode, r.mode_queue, r.category_id, r.status, r.round_no,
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
      'modeQueue', to_jsonb(coalesce(v_room.mode_queue, '{}'::text[])),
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

-- Memajukan room FINISHED ke mode berikutnya di mode_queue dengan pengaturan bawaan mode tersebut.
create or replace function public.advance_next_mode(p_room_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_room record;
  v_next_mode text;
  v_rest_queue text[];
  v_default_rounds integer;
  v_default_seconds integer;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;

  select id, host_id, status, mode_queue
  into v_room
  from public.rooms
  where id = p_room_id
  for update;

  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;
  if v_room.host_id <> v_uid then
    raise exception 'NOT_HOST';
  end if;
  if v_room.status <> 'FINISHED' then
    raise exception 'STATUS_CONFLICT';
  end if;
  if coalesce(array_length(v_room.mode_queue, 1), 0) = 0 then
    raise exception 'INVALID_SETTINGS';
  end if;

  v_next_mode := v_room.mode_queue[1];
  v_rest_queue := coalesce(v_room.mode_queue[2:array_length(v_room.mode_queue, 1)], '{}'::text[]);

  v_default_rounds := case v_next_mode
    when 'DOODLE_DATE' then 5
    when 'ARCADE_RUSH' then 3
    else 10
  end;

  v_default_seconds := case v_next_mode
    when 'KNOW_YOUR_PARTNER' then 15
    when 'HEART_TO_HEART' then 15
    when 'DOODLE_DATE' then 45
    when 'ARCADE_RUSH' then 45
    else 10
  end;

  update public.rooms
  set mode = v_next_mode,
      mode_queue = v_rest_queue,
      category_id = null,
      status = 'LOBBY',
      round_no = 0,
      total_rounds = v_default_rounds,
      answer_seconds = v_default_seconds,
      question_style = 'MIXED',
      difficulty = 'MIXED',
      lives = 3,
      question_ids = '[]'::jsonb,
      answers_open_at = null,
      deadline_at = null,
      finished_at = null
  where id = p_room_id;

  delete from public.answers where room_id = p_room_id;

  if v_next_mode not in ('SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM', 'ARCADE_RUSH') then
    delete from public.room_players
    where room_id = p_room_id and bot_name is not null;
  end if;

  update public.room_players
  set score = 0,
      lives = 3,
      is_ready = (bot_name is not null or user_id = v_room.host_id)
  where room_id = p_room_id;

  return public.get_room_state(p_room_id);
end;
$$;

revoke all on function public.advance_next_mode(uuid) from public, anon;
grant execute on function public.advance_next_mode(uuid) to authenticated;

-- RPC permainan: submit_answer serta apply_settings, apply_round_start, apply_round_result (service_role CAS).

-- Menyimpan jawaban pertama pemain pada ronde aktif dan mengembalikan tanda semua manusia sudah menjawab.
create or replace function public.submit_answer(
  p_room_id uuid,
  p_round_no integer,
  p_choice_id uuid,
  p_kind text default 'ANSWER'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_room record;
  v_player_id uuid;
  v_elapsed integer;
  v_connected_humans integer;
  v_answered_humans integer;
begin
  if v_uid is null then
    raise exception 'UNAUTHENTICATED';
  end if;
  if p_kind not in ('ANSWER', 'GUESS') then
    raise exception 'INVALID_SETTINGS';
  end if;

  select status, round_no, answers_open_at, deadline_at
  into v_room
  from public.rooms
  where id = p_room_id
  for update;

  if not found then
    raise exception 'ROOM_NOT_FOUND';
  end if;
  if v_room.status <> 'QUESTION' or v_room.round_no <> p_round_no then
    raise exception 'ROUND_CLOSED';
  end if;
  if v_room.answers_open_at is not null and now() < v_room.answers_open_at then
    raise exception 'ANSWERS_NOT_OPEN';
  end if;
  if v_room.deadline_at is not null and now() > v_room.deadline_at then
    raise exception 'ROUND_CLOSED';
  end if;

  select id into v_player_id
  from public.room_players
  where room_id = p_room_id and user_id = v_uid;

  if v_player_id is null then
    raise exception 'NOT_MEMBER';
  end if;

  v_elapsed := greatest(
    0,
    floor(extract(epoch from (now() - coalesce(v_room.answers_open_at, now()))) * 1000)::int
  );

  insert into public.answers (room_id, round_no, player_id, kind, choice_id, elapsed_ms)
  values (p_room_id, p_round_no, v_player_id, p_kind, p_choice_id, v_elapsed)
  on conflict (room_id, round_no, player_id, kind) do nothing;

  select count(*)::int
  into v_connected_humans
  from public.room_players
  where room_id = p_room_id
    and user_id is not null
    and last_seen_at > now() - interval '25 seconds';

  select count(distinct a.player_id)::int
  into v_answered_humans
  from public.answers a
  join public.room_players rp on rp.id = a.player_id
  where a.room_id = p_room_id
    and a.round_no = p_round_no
    and a.kind = p_kind
    and rp.user_id is not null;

  return jsonb_build_object(
    'all_answered', (v_connected_humans > 0 and v_answered_humans >= v_connected_humans)
  );
end;
$$;

revoke all on function public.submit_answer(uuid, integer, uuid, text) from public, anon;
grant execute on function public.submit_answer(uuid, integer, uuid, text) to authenticated;

-- Menerapkan Room Settings dari Edge Function game-engine hanya pada status LOBBY (CAS).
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
  p_is_locked boolean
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
      is_locked = p_is_locked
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

revoke all on function public.apply_settings(uuid, text, uuid, integer, integer, text, text, smallint, text, boolean) from public, anon, authenticated;
grant execute on function public.apply_settings(uuid, text, uuid, integer, integer, text, text, smallint, text, boolean) to service_role;

-- Memulai ronde secara atomik dengan compare-and-set status dan round_no dari server now().
create or replace function public.apply_round_start(
  p_room_id uuid,
  p_expected_status text,
  p_expected_round integer,
  p_next_round integer,
  p_read_ms integer,
  p_duration_ms integer,
  p_question_ids jsonb default null,
  p_seed integer default null
)
returns table (answers_open_at timestamptz, deadline_at timestamptz, server_now timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := now();
  v_open timestamptz := v_now + (greatest(0, p_read_ms) || ' milliseconds')::interval;
  v_deadline timestamptz := v_open + (greatest(1000, p_duration_ms) || ' milliseconds')::interval;
begin
  return query
  update public.rooms r
  set status = 'QUESTION',
      round_no = p_next_round,
      answers_open_at = v_open,
      deadline_at = v_deadline,
      question_ids = coalesce(p_question_ids, r.question_ids),
      seed = coalesce(p_seed, r.seed)
  where r.id = p_room_id
    and r.status = p_expected_status
    and r.round_no = p_expected_round
  returning r.answers_open_at, r.deadline_at, v_now;
end;
$$;

revoke all on function public.apply_round_start(uuid, text, integer, integer, integer, integer, jsonb, integer) from public, anon, authenticated;
grant execute on function public.apply_round_start(uuid, text, integer, integer, integer, integer, jsonb, integer) to service_role;

-- Menerapkan hasil ronde secara atomik (CAS), menulis skor relatif dan transisi ke REVEAL atau FINISHED.
create or replace function public.apply_round_result(
  p_room_id uuid,
  p_expected_round integer,
  p_next_status text,
  p_score_deltas jsonb,
  p_next_lives jsonb default '{}'::jsonb
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_updated integer;
  v_key text;
  v_val text;
begin
  if p_next_status not in ('REVEAL', 'FINISHED') then
    raise exception 'INVALID_SETTINGS';
  end if;

  update public.rooms
  set status = p_next_status,
      finished_at = case when p_next_status = 'FINISHED' then now() else finished_at end
  where id = p_room_id
    and status = 'QUESTION'
    and round_no = p_expected_round;

  get diagnostics v_updated = row_count;
  if v_updated = 0 then
    return false;
  end if;

  for v_key, v_val in select key, value from jsonb_each_text(coalesce(p_score_deltas, '{}'::jsonb)) loop
    update public.room_players
    set score = score + greatest(0, v_val::int)
    where id = v_key::uuid and room_id = p_room_id;
  end loop;

  for v_key, v_val in select key, value from jsonb_each_text(coalesce(p_next_lives, '{}'::jsonb)) loop
    update public.room_players
    set lives = greatest(0, v_val::smallint)
    where id = v_key::uuid and room_id = p_room_id;
  end loop;

  return true;
end;
$$;

revoke all on function public.apply_round_result(uuid, integer, text, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.apply_round_result(uuid, integer, text, jsonb, jsonb) to service_role;

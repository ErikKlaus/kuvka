-- Memfilter list_playable_question_ids dan get_room_state berdasarkan mode agar soal tidak lintas mode.

-- Memilih ID soal aktif yang memenuhi aturan panjang, jumlah opsi, kunci, {subject}, dan mode. O(n)
create or replace function public.list_playable_question_ids(
  p_category_id uuid,
  p_style text,
  p_difficulty text,
  p_mode text
)
returns table (question_id uuid, style text)
language sql
stable
security definer
set search_path = ''
as $$
  with choice_stats as (
    select
      c.question_id,
      count(*)::int as choice_count,
      count(*) filter (where c.is_correct)::int as correct_count,
      min(char_length(c.text))::int as min_choice_len,
      max(char_length(c.text))::int as max_choice_len
    from public.choices c
    group by c.question_id
  )
  select q.id as question_id, q.style
  from public.questions q
  join public.categories cat on cat.id = q.category_id
  left join choice_stats cs on cs.question_id = q.id
  where q.is_active = true
    and (p_category_id is null or q.category_id = p_category_id)
    and (
      p_mode is null
      or (p_mode in ('SPEED_BATTLE', 'SURVIVAL', 'TAG_TEAM') and cat.mode_group = 'KEYED')
      or (p_mode = 'KNOW_YOUR_PARTNER' and cat.mode_group = 'PARTNER')
      or (p_mode = 'HEART_TO_HEART' and cat.slug = 'relationship')
      or (p_mode = 'THIS_OR_THAT' and cat.mode_group = 'PREFERENCE')
      or (p_mode = 'DOODLE_DATE' and cat.mode_group = 'DRAW')
    )
    and (p_style = 'MIXED' or q.style = p_style)
    and (
      p_difficulty = 'MIXED'
      or cat.mode_group <> 'KEYED'
      or q.difficulty = p_difficulty
    )
    and (
      (
        cat.mode_group = 'DRAW'
        and coalesce(cs.choice_count, 0) = 0
        and (
          (q.style = 'QUICK' and char_length(q.text) <= 24)
          or (q.style = 'STUDY_CASE' and char_length(q.text) <= 90)
        )
      )
      or (
        cat.mode_group <> 'DRAW'
        and coalesce(cs.choice_count, 0) = case cat.mode_group
          when 'PREFERENCE' then 2
          else 4
        end
        and (cat.mode_group <> 'KEYED' or coalesce(cs.correct_count, 0) = 1)
        and (
          cat.mode_group <> 'PARTNER'
          or position('{subject}' in q.text) > 0
          or position('{subject}' in coalesce(q.context, '')) > 0
        )
        and (
          (
            q.style = 'QUICK'
            and coalesce(cs.min_choice_len, 0) >= 1
            and coalesce(cs.max_choice_len, 0) <= 24
          )
          or (
            q.style = 'STUDY_CASE'
            and char_length(coalesce(q.context, '')) between 80 and 240
            and coalesce(cs.min_choice_len, 0) >= 30
            and coalesce(cs.max_choice_len, 0) <= 90
          )
        )
      )
    );
$$;

revoke all on function public.list_playable_question_ids(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.list_playable_question_ids(uuid, text, text, text) to service_role;

-- Memperbarui get_room_state agar menghitung soal layak main sesuai mode room. O(n)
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
  from public.list_playable_question_ids(
    v_room.category_id,
    v_room.question_style,
    v_room.difficulty,
    v_room.mode
  );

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

revoke all on function public.get_room_state(uuid) from public, anon;
grant execute on function public.get_room_state(uuid) to authenticated;

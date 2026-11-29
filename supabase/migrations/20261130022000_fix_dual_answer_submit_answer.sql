-- Memperbaiki submit_answer agar mode dua-jawaban (Know Your Partner & Heart to Heart) baru menutup ronde setelah semua pemain mengirim ANSWER dan GUESS.

-- Menyimpan jawaban/tebakan pemain dengan validasi mode dua-jawaban dan cek kelengkapan ronde. O(n)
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
  v_player record;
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

  select mode, status, round_no, answers_open_at, deadline_at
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

  select id, lives into v_player
  from public.room_players
  where room_id = p_room_id and user_id = v_uid;

  if v_player.id is null then
    raise exception 'NOT_MEMBER';
  end if;

  -- Peserta Survival tanpa nyawa hanya menonton dan tidak boleh menjawab.
  if v_room.mode = 'SURVIVAL' and v_player.lives <= 0 then
    raise exception 'NOT_YOUR_TURN';
  end if;

  -- Heart to Heart mewajibkan langkah 1 (ANSWER) terkunci sebelum langkah 2 (GUESS).
  if v_room.mode = 'HEART_TO_HEART' and p_kind = 'GUESS' then
    if not exists (
      select 1 from public.answers
      where room_id = p_room_id
        and round_no = p_round_no
        and player_id = v_player.id
        and kind = 'ANSWER'
    ) then
      raise exception 'GUESS_BEFORE_ANSWER';
    end if;
  end if;

  v_elapsed := greatest(
    0,
    floor(extract(epoch from (now() - coalesce(v_room.answers_open_at, now()))) * 1000)::int
  );

  insert into public.answers (room_id, round_no, player_id, kind, choice_id, elapsed_ms)
  values (p_room_id, p_round_no, v_player.id, p_kind, p_choice_id, v_elapsed)
  on conflict (room_id, round_no, player_id, kind) do nothing;

  select count(*)::int
  into v_connected_humans
  from public.room_players
  where room_id = p_room_id
    and user_id is not null
    and last_seen_at > now() - interval '25 seconds'
    and (v_room.mode <> 'SURVIVAL' or lives > 0);

  if v_room.mode in ('KNOW_YOUR_PARTNER', 'HEART_TO_HEART') then
    select count(*)::int
    into v_answered_humans
    from (
      select a.player_id
      from public.answers a
      join public.room_players rp on rp.id = a.player_id
      where a.room_id = p_room_id
        and a.round_no = p_round_no
        and a.kind in ('ANSWER', 'GUESS')
        and rp.user_id is not null
      group by a.player_id
      having count(distinct a.kind) = 2
    ) completed;
  else
    select count(distinct a.player_id)::int
    into v_answered_humans
    from public.answers a
    join public.room_players rp on rp.id = a.player_id
    where a.room_id = p_room_id
      and a.round_no = p_round_no
      and a.kind = p_kind
      and rp.user_id is not null;
  end if;

  return jsonb_build_object(
    'all_answered', (v_connected_humans > 0 and v_answered_humans >= v_connected_humans)
  );
end;
$$;

revoke all on function public.submit_answer(uuid, integer, uuid, text) from public, anon;
grant execute on function public.submit_answer(uuid, integer, uuid, text) to authenticated;

-- Mendukung mode tanpa timer (Know Your Partner & Heart to Heart) dengan deadline_at = null saat p_duration_ms <= 0.

-- Memulai ronde baru dengan compare-and-set; bila p_duration_ms <= 0 maka deadline_at diset null (tanpa timer). O(1)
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
returns table (
  answers_open_at timestamptz,
  deadline_at timestamptz,
  server_now timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := now();
  v_open timestamptz := v_now + (greatest(0, p_read_ms) || ' milliseconds')::interval;
  v_deadline timestamptz := case
    when p_duration_ms <= 0 then null
    else v_open + (greatest(1000, p_duration_ms) || ' milliseconds')::interval
  end;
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

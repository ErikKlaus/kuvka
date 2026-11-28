-- Penjagaan bank soal: fungsi list_playable_question_ids dan view question_health.

-- Memilih ID soal aktif yang memenuhi seluruh aturan panjang, jumlah opsi, kunci tunggal, dan {subject}. O(n)
create or replace function public.list_playable_question_ids(
  p_category_id uuid default null,
  p_style text default 'MIXED',
  p_difficulty text default 'MIXED'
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

revoke all on function public.list_playable_question_ids(uuid, text, text) from public, anon, authenticated;
grant execute on function public.list_playable_question_ids(uuid, text, text) to service_role;

-- View diagnostik soal tidak layak main beserta alasannya; hanya dapat dibaca dari Table Editor/service_role.
create or replace view public.question_health
with (security_invoker = true)
as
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
select
  q.id,
  cat.slug as category_slug,
  q.style,
  q.text,
  case
    when cat.mode_group = 'DRAW' and coalesce(cs.choice_count, 0) > 0 then 'DRAW_HAS_CHOICES'
    when cat.mode_group = 'DRAW' and q.style = 'QUICK' and char_length(q.text) > 24 then 'DRAW_QUICK_TOO_LONG'
    when cat.mode_group = 'DRAW' and q.style = 'STUDY_CASE' and char_length(q.text) > 90 then 'DRAW_STUDY_TOO_LONG'
    when cat.mode_group = 'PREFERENCE' and coalesce(cs.choice_count, 0) <> 2 then 'INVALID_CHOICE_COUNT'
    when cat.mode_group in ('KEYED', 'PARTNER') and coalesce(cs.choice_count, 0) <> 4 then 'INVALID_CHOICE_COUNT'
    when cat.mode_group = 'KEYED' and coalesce(cs.correct_count, 0) <> 1 then 'MISSING_SINGLE_KEY'
    when cat.mode_group = 'PARTNER'
      and position('{subject}' in q.text) = 0
      and position('{subject}' in coalesce(q.context, '')) = 0 then 'MISSING_SUBJECT_PLACEHOLDER'
    when cat.mode_group <> 'DRAW' and q.style = 'QUICK' and coalesce(cs.max_choice_len, 0) > 24 then 'QUICK_CHOICE_TOO_LONG'
    when cat.mode_group <> 'DRAW' and q.style = 'STUDY_CASE'
      and char_length(coalesce(q.context, '')) not between 80 and 240 then 'STUDY_CONTEXT_LENGTH'
    when cat.mode_group <> 'DRAW' and q.style = 'STUDY_CASE'
      and (coalesce(cs.min_choice_len, 0) < 30 or coalesce(cs.max_choice_len, 0) > 90) then 'STUDY_CHOICE_LENGTH'
    else null
  end as reason
from public.questions q
join public.categories cat on cat.id = q.category_id
left join choice_stats cs on cs.question_id = q.id
where q.is_active = true
  and (
    (cat.mode_group = 'DRAW' and (coalesce(cs.choice_count, 0) > 0 or (q.style = 'QUICK' and char_length(q.text) > 24) or (q.style = 'STUDY_CASE' and char_length(q.text) > 90)))
    or (cat.mode_group = 'PREFERENCE' and coalesce(cs.choice_count, 0) <> 2)
    or (cat.mode_group in ('KEYED', 'PARTNER') and coalesce(cs.choice_count, 0) <> 4)
    or (cat.mode_group = 'KEYED' and coalesce(cs.correct_count, 0) <> 1)
    or (cat.mode_group = 'PARTNER' and position('{subject}' in q.text) = 0 and position('{subject}' in coalesce(q.context, '')) = 0)
    or (cat.mode_group <> 'DRAW' and q.style = 'QUICK' and coalesce(cs.max_choice_len, 0) > 24)
    or (cat.mode_group <> 'DRAW' and q.style = 'STUDY_CASE' and (char_length(coalesce(q.context, '')) not between 80 and 240 or coalesce(cs.min_choice_len, 0) < 30 or coalesce(cs.max_choice_len, 0) > 90))
  );

revoke all on public.question_health from public, anon, authenticated;
grant select on public.question_health to service_role;

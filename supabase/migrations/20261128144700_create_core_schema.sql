-- Skema inti Kuvka: profiles, categories, questions, choices, rooms, room_players, answers, drawings, join_rate_limits.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 20),
  avatar_color text not null default 'pink' check (
    avatar_color in ('pink', 'pinkStrong', 'periwinkle', 'butter', 'mint', 'lavender')
  ),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null check (char_length(btrim(name)) > 0),
  mode_group text not null check (mode_group in ('KEYED', 'PARTNER', 'PREFERENCE', 'DRAW'))
);
alter table public.categories enable row level security;

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  style text not null default 'QUICK' check (style in ('QUICK', 'STUDY_CASE')),
  context text,
  text text not null check (char_length(btrim(text)) > 0),
  image_path text,
  difficulty text check (difficulty is null or difficulty in ('EASY', 'MEDIUM', 'HARD')),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  constraint questions_length_by_style check (
    (style = 'QUICK' and char_length(text) <= 90 and (context is null or context = ''))
    or (
      style = 'STUDY_CASE'
      and char_length(text) <= 140
      and (context is null or char_length(context) <= 240)
    )
  )
);
alter table public.questions enable row level security;

create table public.choices (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  position smallint not null default 1 check (position between 1 and 4),
  text text not null check (char_length(btrim(text)) between 1 and 90),
  is_correct boolean not null default false,
  unique (question_id, position)
);
alter table public.choices enable row level security;

-- Hanya satu kunci jawaban per soal berkunci.
create unique index choices_one_correct_per_question
  on public.choices (question_id)
  where (is_correct = true);

create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  host_id uuid not null references public.profiles(id) on delete restrict,
  mode text not null default 'SPEED_BATTLE' check (
    mode in (
      'SPEED_BATTLE',
      'KNOW_YOUR_PARTNER',
      'HEART_TO_HEART',
      'THIS_OR_THAT',
      'SURVIVAL',
      'TAG_TEAM',
      'DOODLE_DATE',
      'ARCADE_RUSH'
    )
  ),
  category_id uuid references public.categories(id) on delete restrict,
  status text not null default 'LOBBY' check (
    status in ('LOBBY', 'COUNTDOWN', 'QUESTION', 'REVEAL', 'FINISHED')
  ),
  round_no integer not null default 0 check (round_no >= 0),
  total_rounds integer not null default 10 check (total_rounds between 1 and 20),
  answer_seconds integer not null default 10 check (answer_seconds between 5 and 90),
  difficulty text not null default 'MIXED' check (
    difficulty in ('EASY', 'MEDIUM', 'HARD', 'MIXED')
  ),
  lives smallint not null default 3 check (lives in (1, 3, 5)),
  bot_level text not null default 'NORMAL' check (bot_level in ('EASY', 'NORMAL', 'HARD')),
  is_locked boolean not null default false,
  question_style text not null default 'MIXED' check (
    question_style in ('QUICK', 'STUDY_CASE', 'MIXED')
  ),
  answers_open_at timestamptz,
  deadline_at timestamptz,
  question_ids jsonb not null default '[]'::jsonb,
  seed integer not null default 0,
  created_at timestamptz not null default now(),
  finished_at timestamptz
);
alter table public.rooms enable row level security;

create table public.room_players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  bot_name text,
  team text check (team is null or team in ('A', 'B')),
  score integer not null default 0 check (score >= 0),
  lives smallint not null default 3 check (lives >= 0),
  is_ready boolean not null default false,
  last_seen_at timestamptz not null default now(),
  joined_at timestamptz not null default now(),
  unique (room_id, user_id),
  constraint room_players_human_or_bot check (
    (user_id is not null and bot_name is null)
    or (user_id is null and bot_name is not null)
  )
);
alter table public.room_players enable row level security;

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  round_no integer not null check (round_no >= 1),
  player_id uuid not null references public.room_players(id) on delete cascade,
  kind text not null check (kind in ('ANSWER', 'GUESS', 'SCORE')),
  choice_id uuid references public.choices(id) on delete restrict,
  value integer,
  elapsed_ms integer not null default 0 check (elapsed_ms >= 0),
  created_at timestamptz not null default now(),
  unique (room_id, round_no, player_id, kind),
  constraint answers_payload_by_kind check (
    (kind in ('ANSWER', 'GUESS') and choice_id is not null and value is null)
    or (kind = 'SCORE' and choice_id is null and value is not null)
  )
);
alter table public.answers enable row level security;

create table public.drawings (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  round_no integer not null check (round_no >= 1),
  player_id uuid not null references public.room_players(id) on delete cascade,
  prompt_id uuid not null references public.questions(id) on delete restrict,
  strokes jsonb not null,
  reaction text check (reaction is null or reaction in ('CUTE', 'LOL', 'MASTERPIECE')),
  created_at timestamptz not null default now(),
  unique (room_id, round_no, player_id)
);
alter table public.drawings enable row level security;

create table public.join_rate_limits (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  attempted_at timestamptz not null default now()
);
alter table public.join_rate_limits enable row level security;

-- Indeks kinerja, kursor, dan penutup foreign key.
create index questions_category_active_idx on public.questions (category_id, is_active);
create index rooms_status_created_idx on public.rooms (status, created_at);
create index rooms_host_id_idx on public.rooms (host_id);
create index rooms_category_id_idx on public.rooms (category_id);
create index room_players_room_id_idx on public.room_players (room_id);
create index room_players_user_cursor_idx on public.room_players (user_id, joined_at desc, id desc);
create index answers_room_round_idx on public.answers (room_id, round_no);
create index answers_player_id_idx on public.answers (player_id);
create index answers_choice_id_idx on public.answers (choice_id);
create index drawings_player_cursor_idx on public.drawings (player_id, created_at desc, id desc);
create index drawings_prompt_id_idx on public.drawings (prompt_id);
create index join_rate_limits_user_time_idx on public.join_rate_limits (user_id, attempted_at desc);

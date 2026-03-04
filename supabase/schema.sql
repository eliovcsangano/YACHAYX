-- =====================================================
-- QuechuaDuo — Supabase Database Schema Migration
-- Sprint 1: Base tables for Auth, Profiles, and Streaks
-- Sprint 2+: Units, Lessons, Exercises, Progress, Leagues
-- =====================================================

-- ===================== PROFILES =====================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_url text,
  total_xp int default 0,
  current_level int default 1,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profiles_updated
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- RLS for profiles
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);


-- ===================== STREAKS =====================
create table if not exists public.streaks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  current_streak int default 0,
  longest_streak int default 0,
  last_activity_date date,
  updated_at timestamptz default now()
);

create trigger on_streaks_updated
  before update on public.streaks
  for each row execute function public.handle_updated_at();

-- RLS for streaks
alter table public.streaks enable row level security;

create policy "Users can view own streak"
  on public.streaks for select
  using (auth.uid() = user_id);

create policy "Users can insert own streak"
  on public.streaks for insert
  with check (auth.uid() = user_id);

create policy "Users can update own streak"
  on public.streaks for update
  using (auth.uid() = user_id);


-- ===================== UNITS =====================
create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  sort_order int not null,
  icon_name text,
  color_hex text
);

alter table public.units enable row level security;

create policy "Units are viewable by everyone"
  on public.units for select
  using (true);


-- ===================== LESSONS =====================
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units(id) on delete cascade,
  title text not null,
  description text,
  sort_order int not null,
  xp_reward int default 10
);

alter table public.lessons enable row level security;

create policy "Lessons are viewable by everyone"
  on public.lessons for select
  using (true);


-- ===================== EXERCISES =====================
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  type text not null check (type in ('multiple_choice', 'fill_blank', 'matching')),
  question_data jsonb not null,
  answer_data jsonb not null,
  sort_order int not null
);

alter table public.exercises enable row level security;

create policy "Exercises are viewable by everyone"
  on public.exercises for select
  using (true);


-- ===================== USER_PROGRESS =====================
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text default 'locked' check (status in ('locked', 'unlocked', 'in_progress', 'completed')),
  score int default 0,
  xp_earned int default 0,
  completed_at timestamptz,
  created_at timestamptz default now(),
  unique(user_id, lesson_id)
);

alter table public.user_progress enable row level security;

create policy "Users can view own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id);


-- ===================== LEAGUES =====================
create table if not exists public.leagues (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text not null unique check (tier in ('bronze', 'silver', 'gold', 'diamond')),
  min_xp_threshold int not null,
  icon_name text,
  color_hex text
);

alter table public.leagues enable row level security;

create policy "Leagues are viewable by everyone"
  on public.leagues for select
  using (true);

-- Seed leagues
insert into public.leagues (name, tier, min_xp_threshold, icon_name, color_hex) values
  ('Liga de Bronce', 'bronze', 0, 'shield', '#CD7F32'),
  ('Liga de Plata', 'silver', 500, 'shield', '#C0C0C0'),
  ('Liga de Oro', 'gold', 2000, 'crown', '#FFD700'),
  ('Liga de Diamante', 'diamond', 5000, 'gem', '#B9F2FF')
on conflict (tier) do nothing;


-- ===================== LEADERBOARD_ENTRIES =====================
create table if not exists public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  league_id uuid not null references public.leagues(id) on delete cascade,
  weekly_xp int default 0,
  rank_position int,
  week_start date not null,
  updated_at timestamptz default now(),
  unique(user_id, week_start)
);

alter table public.leaderboard_entries enable row level security;

create policy "Leaderboard entries are viewable by everyone"
  on public.leaderboard_entries for select
  using (true);

create policy "Users can insert own leaderboard entry"
  on public.leaderboard_entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own leaderboard entry"
  on public.leaderboard_entries for update
  using (auth.uid() = user_id);


-- ===================== RPC FUNCTIONS =====================

-- Update streak function
create or replace function public.update_streak(p_user_id uuid)
returns void as $$
declare
  v_last_date date;
  v_current int;
  v_longest int;
begin
  select last_activity_date, coalesce(current_streak, 0), coalesce(longest_streak, 0)
  into v_last_date, v_current, v_longest
  from public.streaks
  where user_id = p_user_id;

  if v_last_date = current_date then
    -- Already logged activity today, do nothing
    return;
  elsif v_last_date = current_date - 1 then
    -- Consecutive day
    v_current := v_current + 1;
  else
    -- Streak broken or first activity
    v_current := 1;
  end if;

  if v_current > v_longest then
    v_longest := v_current;
  end if;

  update public.streaks
  set current_streak = v_current,
      longest_streak = v_longest,
      last_activity_date = current_date
  where user_id = p_user_id;
end;
$$ language plpgsql security definer;


-- Complete lesson function
create or replace function public.complete_lesson(
  p_user_id uuid,
  p_lesson_id uuid,
  p_score int
)
returns json as $$
declare
  v_xp_reward int;
  v_xp_earned int;
  v_next_lesson_id uuid;
  v_current_unit_id uuid;
  v_current_sort_order int;
begin
  -- Get lesson XP reward
  select xp_reward, unit_id, sort_order into v_xp_reward, v_current_unit_id, v_current_sort_order
  from public.lessons where id = p_lesson_id;

  -- Calculate XP earned (score-weighted)
  v_xp_earned := (v_xp_reward * p_score) / 100;

  -- Update or insert user progress
  insert into public.user_progress (user_id, lesson_id, status, score, xp_earned, completed_at)
  values (p_user_id, p_lesson_id, 'completed', p_score, v_xp_earned, now())
  on conflict (user_id, lesson_id)
  do update set 
    status = 'completed', 
    score = greatest(user_progress.score, excluded.score),
    xp_earned = greatest(user_progress.xp_earned, excluded.xp_earned), 
    completed_at = now();

  -- Add XP to profile
  update public.profiles
  set total_xp = total_xp + v_xp_earned,
      current_level = greatest(1, ((total_xp + v_xp_earned) / 100) + 1)
  where id = p_user_id;

  -- Update streak
  perform public.update_streak(p_user_id);

  -- Unlock next lesson in same unit
  select id into v_next_lesson_id
  from public.lessons
  where unit_id = v_current_unit_id
    and sort_order = v_current_sort_order + 1
  limit 1;

  if v_next_lesson_id is not null then
    insert into public.user_progress (user_id, lesson_id, status)
    values (p_user_id, v_next_lesson_id, 'unlocked')
    on conflict (user_id, lesson_id) do nothing;
  end if;

  return json_build_object('xp_earned', v_xp_earned, 'next_lesson_id', v_next_lesson_id);
end;
$$ language plpgsql security definer;


-- Get leaderboard function
create or replace function public.get_leaderboard(p_league_tier text, p_week_start date)
returns table (
  user_id uuid,
  username text,
  display_name text,
  avatar_url text,
  weekly_xp int,
  rank_position bigint
) as $$
begin
  return query
  select
    le.user_id,
    p.username,
    p.display_name,
    p.avatar_url,
    le.weekly_xp,
    row_number() over (order by le.weekly_xp desc) as rank_position
  from public.leaderboard_entries le
  join public.profiles p on p.id = le.user_id
  join public.leagues l on l.id = le.league_id
  where l.tier = p_league_tier
    and le.week_start = p_week_start
  order by le.weekly_xp desc
  limit 50;
end;
$$ language plpgsql security definer;

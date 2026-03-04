-- Run this in your Supabase SQL Editor to update the functions for Sprint 4

-- 1. Update streak function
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


-- 2. Complete lesson function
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

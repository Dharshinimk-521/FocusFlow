-- ==========================================================
-- FOCUSFLOW DATABASE SCHEMA
-- Execute this script in your Supabase SQL Editor.
-- ==========================================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text,
  avatar_url text,
  theme_preference text default 'dark',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile." on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile." on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);


-- 2. TASKS TABLE
create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  priority text check (priority in ('High', 'Medium', 'Low')) default 'Medium',
  completed boolean default false not null,
  category text default 'General',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Tasks
alter table public.tasks enable row level security;

create policy "Users can manage their own tasks." on public.tasks
  for all using (auth.uid() = user_id);


-- 3. HABITS TABLE
create table if not exists public.habits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  streak integer default 0 not null,
  completed_today boolean default false not null,
  last_done date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Habits
alter table public.habits enable row level security;

create policy "Users can manage their own habits." on public.habits
  for all using (auth.uid() = user_id);


-- 4. FOCUS SESSIONS TABLE
create table if not exists public.focus_sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  duration_minutes integer default 25 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Focus Sessions
alter table public.focus_sessions enable row level security;

create policy "Users can manage their own focus sessions." on public.focus_sessions
  for all using (auth.uid() = user_id);


-- 5. WEEKLY TASKS TABLE
create table if not exists public.weekly_tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  week_start date not null,
  day_of_week text check (day_of_week in ('Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun')) not null,
  text text not null,
  done boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Weekly Tasks
alter table public.weekly_tasks enable row level security;

create policy "Users can manage their own weekly tasks." on public.weekly_tasks
  for all using (auth.uid() = user_id);


-- 6. WEEKLY GOALS & HISTORY TABLE
create table if not exists public.weekly_goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  week_start date not null,
  goal text,
  reward text,
  consistency_score integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, week_start)
);

-- Enable RLS for Weekly Goals
alter table public.weekly_goals enable row level security;

create policy "Users can manage their own weekly goals." on public.weekly_goals
  for all using (auth.uid() = user_id);


-- 7. PROFILE AUTO-CREATION TRIGGER
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, avatar_url, theme_preference)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', 'https://api.dicebear.com/7.x/bottts/svg?seed=' || new.id),
    'dark'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

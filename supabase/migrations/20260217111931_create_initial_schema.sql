-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  anxiety_level int check (anxiety_level between 1 and 5),
  social_goals text[] default '{}',
  triggers text[] default '{}',
  current_difficulty text default 'easy' check (current_difficulty in ('easy', 'medium', 'hard')),
  streak_count int default 0,
  longest_streak int default 0,
  created_at timestamptz default now()
);

-- Quests table (one row per daily quest)
create table public.quests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  quest_text text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  date date not null default current_date,
  completed boolean default false,
  completed_at timestamptz,
  feedback_rating text check (feedback_rating in ('too_easy', 'just_right', 'too_hard')),
  feedback_text text,
  created_at timestamptz default now()
);

-- Index for fast calendar/history queries
create index quests_user_date_idx on public.quests (user_id, date);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.quests enable row level security;

-- Profiles: users can only read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Quests: users can only access their own quests
create policy "Users can view own quests"
  on public.quests for select
  using (auth.uid() = user_id);

create policy "Users can insert own quests"
  on public.quests for insert
  with check (auth.uid() = user_id);

create policy "Users can update own quests"
  on public.quests for update
  using (auth.uid() = user_id);

-- Auto-create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

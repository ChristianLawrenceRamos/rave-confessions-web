-- SUPABASE SCHEMA FOR CONFESS APP
-- Run this in Supabase SQL Editor

-- AUTHENTICATED USERS
-- (You can use email magic links or OAuth later; Sign in with Apple for iOS submission.)

-- TABLE: profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  alias text check (char_length(alias) <= 32),
  avatar_url text,
  preferred_scope text check (preferred_scope in ('inside','outside')) default 'inside',
  show_daily_streak boolean default true,
  show_poop_streak boolean default false,
  poop_badge_public boolean default false
);

-- TABLE: confessions
create table if not exists public.confessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz default now(),
  text text not null check (char_length(text) <= 500),
  category text not null, -- merged labels
  is_daily boolean default false,
  daily_date date,
  is_demon boolean default false,
  demon_date date,
  scope text not null check (scope in ('inside','outside')),
  event_tag text, -- venue/festival name
  location_tag text, -- city/geo label
  audio_url text, -- supabase storage path
  audio_effect text, -- 'none'|'reverb'|'pitch_up'|'echo'
  auto_confession boolean default false, -- "I confess… I pooped my pants."
  reports_count int default 0
);

-- TABLE: votes
create table if not exists public.votes (
  confession_id uuid references public.confessions(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  dir text check (dir in ('up','down')),
  created_at timestamptz default now(),
  primary key (confession_id, user_id)
);

-- TABLE: reports
create table if not exists public.reports (
  id bigserial primary key,
  confession_id uuid references public.confessions(id) on delete cascade,
  reporter_id uuid references auth.users(id) on delete cascade,
  reason text,
  created_at timestamptz default now()
);

-- TABLE: streaks
create table if not exists public.streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  daily_streak int default 0,
  last_daily date,
  poop_streak int default 0,
  last_poop date
);

-- TABLE: events (local raves/concerts listings; can be admin-seeded)
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  venue text,
  city text,
  start_date date not null,
  end_date date,
  created_at timestamptz default now()
);

-- INDEXES
create index if not exists idx_confessions_created on public.confessions(created_at desc);
create index if not exists idx_confessions_daily on public.confessions(is_daily, daily_date);
create index if not exists idx_confessions_demon on public.confessions(is_demon, demon_date);
create index if not exists idx_confessions_category on public.confessions(category);
create index if not exists idx_events_date on public.events(start_date);

-- RLS (Row Level Security)
alter table public.profiles enable row level security;
alter table public.confessions enable row level security;
alter table public.votes enable row level security;
alter table public.reports enable row level security;
alter table public.streaks enable row level security;
alter table public.events enable row level security;

-- POLICIES
-- profiles: users read all (public profiles), write own
create policy "read profiles" on public.profiles for select using (true);
create policy "upsert own profile" on public.profiles
  for insert with check (auth.uid() = id)
  using (auth.uid() = id);
create policy "update own profile" on public.profiles
  for update using (auth.uid() = id);

-- confessions: read all; insert if auth; update/delete own
create policy "read confessions" on public.confessions for select using (true);
create policy "insert confessions" on public.confessions
  for insert with check (auth.uid() = user_id);
create policy "update own confessions" on public.confessions
  for update using (auth.uid() = user_id);
create policy "delete own confessions" on public.confessions
  for delete using (auth.uid() = user_id);

-- votes: upsert own
create policy "read votes" on public.votes for select using (true);
create policy "upsert own vote" on public.votes
  for insert with check (auth.uid() = user_id);
create policy "update own vote" on public.votes
  for update using (auth.uid() = user_id);
create policy "delete own vote" on public.votes
  for delete using (auth.uid() = user_id);

-- reports: insert own; read own; (mods can be future role)
create policy "insert report" on public.reports
  for insert with check (auth.uid() = reporter_id);
create policy "read reports own" on public.reports
  for select using (auth.uid() = reporter_id);

-- streaks: read/write own
create policy "read own streaks" on public.streaks for select using (auth.uid() = user_id);
create policy "upsert own streaks" on public.streaks
  for insert with check (auth.uid() = user_id);
create policy "update own streaks" on public.streaks
  for update using (auth.uid() = user_id);

-- events: read all; write restricted (admin role later)
create policy "read events" on public.events for select using (true);

-- STORAGE: bucket for voice clips
-- In Supabase Storage UI, create bucket 'confess-audio' public=false
-- Create policy: authenticated users can upload/list their own prefix 'user/<uid>/*'

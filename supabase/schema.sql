-- TSA Casio Master — Supabase schema (run once in the Supabase SQL editor)
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

create policy "Users read own progress" on public.user_progress
  for select using (auth.uid() = user_id);
create policy "Users insert own progress" on public.user_progress
  for insert with check (auth.uid() = user_id);
create policy "Users update own progress" on public.user_progress
  for update using (auth.uid() = user_id);

-- Then enable Email + Google providers in Authentication -> Providers and add your site URL to Redirect URLs.
-- Create .env.local with:
--   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
--   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

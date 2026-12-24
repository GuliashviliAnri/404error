-- 404error v0.1: run once in the Supabase SQL editor.
-- Progress is user-owned. No service-role keys are needed in the browser.
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_slug text not null,
  status text not null default 'completed' check (status in ('completed')),
  completed_at timestamptz not null default now(),
  primary key (user_id,lesson_slug)
);
alter table public.lesson_progress enable row level security;
revoke all on public.lesson_progress from anon;
grant select,insert,update on public.lesson_progress to authenticated;
create policy "read own lesson progress" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own lesson progress" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own lesson progress" on public.lesson_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
-- Notes: The lesson slug is currently sent by the client; it is not a proof
-- of passing a proctored exam. Official grades/unlocks must be server-validated.

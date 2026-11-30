-- TUD Spaces lead database (Supabase Postgres).
-- Run once in the Supabase SQL editor, then put the project URL and the anon (public) key in
-- site.supabase_url / site.supabase_anon_key in src/data/content.json.
-- The website can only ADD leads with the anon key; reading them needs a signed-in admin.

create table if not exists public.leads (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (phone ~ '^[0-9]{10}$'),
  email       text check (email is null or (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$')),
  goal        text check (goal is null or char_length(goal) <= 200),
  service     text check (service is null or char_length(service) <= 300),
  message     text check (message is null or char_length(message) <= 4000),
  page        text check (page is null or char_length(page) <= 300),
  source      text check (source is null or char_length(source) <= 300),
  utm         jsonb not null default '{}'::jsonb,
  elapsed_ms  integer,
  status      text not null default 'new' check (status in ('new', 'contacted', '3d-sent', 'quoted', 'won', 'lost', 'spam')),
  notes       text
);

create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_phone_idx on public.leads (phone);

alter table public.leads enable row level security;

-- Website visitors (anon key): insert only, and only as a new lead.
drop policy if exists "website can add leads" on public.leads;
create policy "website can add leads" on public.leads
  for insert to anon
  with check (status = 'new' and notes is null);

-- Team members signed in to the admin panel: read and update.
drop policy if exists "team can read leads" on public.leads;
create policy "team can read leads" on public.leads
  for select to authenticated using (true);
drop policy if exists "team can update leads" on public.leads;
create policy "team can update leads" on public.leads
  for update to authenticated using (true) with check (true);

revoke all on public.leads from anon;
grant insert (name, phone, email, goal, service, message, page, source, utm, elapsed_ms) on public.leads to anon;
grant select, update on public.leads to authenticated;

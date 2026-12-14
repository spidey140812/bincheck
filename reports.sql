create table public.reports (
  id bigint generated always as identity primary key,
  lat double precision not null check (lat between 6 and 38),
  lon double precision not null check (lon between 68 and 98),
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
grant select on public.reports to anon;
grant insert (lat, lon) on public.reports to anon;
create policy "anyone can read" on public.reports for select to anon using (true);
create policy "anyone can add" on public.reports for insert to anon with check (true);

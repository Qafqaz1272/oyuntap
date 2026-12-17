create table if not exists public.download_link_reports (
  id uuid primary key default gen_random_uuid(),
  game_id text not null references public.games(id) on delete cascade,
  download_url text not null,
  download_label text not null default '',
  platform text not null default '',
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create unique index if not exists download_link_reports_one_open_per_link
  on public.download_link_reports (game_id, download_url)
  where status = 'open';

create index if not exists download_link_reports_open_created_at
  on public.download_link_reports (created_at desc)
  where status = 'open';

alter table public.download_link_reports enable row level security;
revoke all on public.download_link_reports from public, anon, authenticated;
grant all on public.download_link_reports to service_role;
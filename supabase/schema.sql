create table if not exists public.games (
  id text primary key,
  slug text not null unique,
  title text not null,
  platforms jsonb not null default '[]'::jsonb check (jsonb_typeof(platforms) = 'array'),
  genre text not null default 'Adventure',
  year integer,
  release_date text not null default '',
  descriptions jsonb not null default '{}'::jsonb,
  cover text not null,
  hero text not null,
  screenshots jsonb not null default '[]'::jsonb check (jsonb_typeof(screenshots) = 'array'),
  trailer text not null default '',
  requirements text not null default '',
  downloads jsonb not null default '[]'::jsonb check (jsonb_typeof(downloads) = 'array'),
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.banners (
  id text primary key,
  title text not null,
  description text not null default '',
  descriptions jsonb not null default '{}'::jsonb,
  image text not null,
  game_id text references public.games(id) on delete set null,
  sort_order integer not null default 0
);

create table if not exists public.sections (
  id text primary key,
  visible boolean not null default true,
  sort_order integer not null
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null
);

create table if not exists public.admin_sessions (
  token_hash text primary key,
  csrf text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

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

create table if not exists public.game_reviews (
  id uuid primary key default gen_random_uuid(),
  game_id text not null references public.games(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 40),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 1500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_reply text not null default '' check (char_length(admin_reply) <= 1500),
  admin_reply_name text not null default '' check (char_length(admin_reply_name) <= 60),
  admin_reply_avatar text not null default '' check (char_length(admin_reply_avatar) <= 2048),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  check (admin_reply = '' or admin_reply_name <> '')
);

create index if not exists game_reviews_status_created_at
  on public.game_reviews (status, created_at desc);

create index if not exists game_reviews_game_status_created_at
  on public.game_reviews (game_id, status, created_at desc);

create or replace view public.game_rating_summary
with (security_invoker = true)
as
select
  game_id,
  count(*)::integer as rating_count,
  round(avg(rating)::numeric, 1) as rating_average
from public.game_reviews
where status = 'approved'
group by game_id;

alter table public.games enable row level security;
alter table public.banners enable row level security;
alter table public.sections enable row level security;
alter table public.settings enable row level security;
alter table public.admin_sessions enable row level security;
alter table public.download_link_reports enable row level security;
alter table public.game_reviews enable row level security;

grant all on public.games, public.banners, public.sections, public.settings, public.admin_sessions to service_role;
revoke all on public.download_link_reports from public, anon, authenticated;
grant all on public.download_link_reports to service_role;
revoke all on public.game_reviews from public, anon, authenticated;
grant all on public.game_reviews to service_role;
revoke all on public.game_rating_summary from public, anon, authenticated;
grant select on public.game_rating_summary to service_role;

insert into public.sections (id, visible, sort_order) values
  ('new-releases', true, 0),
  ('popular', true, 1),
  ('pc', true, 2),
  ('android', true, 3),
  ('playstation', true, 4),
  ('ios', true, 5)
on conflict (id) do nothing;

insert into public.settings (key, value) values
  ('logo', '"OyunTap"'::jsonb),
  ('contact_email', '""'::jsonb),
  ('social_links', '[]'::jsonb),
  ('review_admin_name', '""'::jsonb),
  ('review_admin_avatar', '""'::jsonb)
on conflict (key) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gamexora', 'gamexora', true, 8388608, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists gamexora_public_read on storage.objects;
create policy gamexora_public_read on storage.objects
  for select using (bucket_id = 'gamexora');

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'games'
  ) then
    execute 'alter publication supabase_realtime add table public.games';
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'banners'
  ) then
    execute 'alter publication supabase_realtime add table public.banners';
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'sections'
  ) then
    execute 'alter publication supabase_realtime add table public.sections';
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'settings'
  ) then
    execute 'alter publication supabase_realtime add table public.settings';
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'game_reviews'
  ) then
    execute 'alter publication supabase_realtime add table public.game_reviews';
  end if;
end $$;

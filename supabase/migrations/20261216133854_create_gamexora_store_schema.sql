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

alter table public.games enable row level security;
alter table public.banners enable row level security;
alter table public.sections enable row level security;
alter table public.settings enable row level security;
alter table public.admin_sessions enable row level security;

grant all on public.games, public.banners, public.sections, public.settings, public.admin_sessions to service_role;

insert into public.sections (id, visible, sort_order) values
  ('new-releases', true, 0),
  ('popular', true, 1),
  ('pc', true, 2),
  ('android', true, 3),
  ('playstation', true, 4),
  ('ios', true, 5)
on conflict (id) do nothing;

insert into public.settings (key, value) values
  ('logo', '"GAMEXORA"'::jsonb),
  ('contact_email', '""'::jsonb),
  ('social_links', '[]'::jsonb)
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
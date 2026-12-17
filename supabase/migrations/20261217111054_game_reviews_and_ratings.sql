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

alter table public.game_reviews enable row level security;
revoke all on public.game_reviews from public, anon, authenticated;
grant all on public.game_reviews to service_role;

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

revoke all on public.game_rating_summary from public, anon, authenticated;
grant select on public.game_rating_summary to service_role;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'game_reviews'
  ) then
    execute 'alter publication supabase_realtime add table public.game_reviews';
  end if;
end $$;
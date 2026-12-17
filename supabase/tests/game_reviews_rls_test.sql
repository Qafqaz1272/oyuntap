begin;
select plan(8);

select ok(
  (select relrowsecurity from pg_class where oid = 'public.game_reviews'::regclass),
  'RLS is enabled for game reviews'
);
select ok(
  not has_table_privilege('anon', 'public.game_reviews', 'select,insert,update,delete'),
  'anon has no direct privileges on game reviews'
);
select ok(
  not has_table_privilege('authenticated', 'public.game_reviews', 'select,insert,update,delete'),
  'authenticated has no direct privileges on game reviews'
);
select ok(
  has_table_privilege('service_role', 'public.game_reviews', 'select,insert,update,delete'),
  'the server role can manage game reviews'
);
select ok(
  not has_table_privilege('anon', 'public.game_rating_summary', 'select'),
  'anon cannot query the rating summary view directly'
);
select ok(
  not has_table_privilege('authenticated', 'public.game_rating_summary', 'select'),
  'authenticated cannot query the rating summary view directly'
);

set local role anon;
select throws_ok(
  $$select * from public.game_reviews$$,
  '42501',
  null,
  'anon cannot read review rows'
);

set local role authenticated;
select throws_ok(
  $$insert into public.game_reviews (game_id, display_name, rating, body)
    values ('game', 'Player', 5, 'A verified review')$$,
  '42501',
  null,
  'authenticated cannot insert review rows directly'
);

select * from finish();
rollback;

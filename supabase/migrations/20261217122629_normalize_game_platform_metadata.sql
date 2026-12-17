UPDATE public.games
SET platforms = (
  SELECT COALESCE(jsonb_agg(platform.value ORDER BY platform.ordinality), '[]'::jsonb)
  FROM jsonb_array_elements(public.games.platforms) WITH ORDINALITY AS platform(value, ordinality)
  WHERE platform.value <> '"Android"'::jsonb
)
WHERE slug = 'hades'
  AND platforms @> '["Android"]'::jsonb;

UPDATE public.games
SET year = 2022
WHERE slug = 'elden-ring'
  AND year IS DISTINCT FROM 2022;
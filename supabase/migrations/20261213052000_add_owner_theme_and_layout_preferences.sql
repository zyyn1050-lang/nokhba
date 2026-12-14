alter table public.site_settings
  add column if not exists theme jsonb not null default '{"name":"rose","key":"rose","primary":"#A85578","primaryDark":"#873B5C","soft":"#FCEEF3","background":"#FFFBFC","card":"#FFFFFF","text":"#29212A","border":"#F1DCE5"}'::jsonb,
  add column if not exists nav_order jsonb not null default '["home","library","labs","ai","quizzes","competitions","community","rooms","profile","owner"]'::jsonb,
  add column if not exists home_order jsonb not null default '["robot","daily","plan","status"]'::jsonb;

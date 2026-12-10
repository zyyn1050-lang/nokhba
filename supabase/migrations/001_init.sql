-- ============================================================
-- NOKHBA | نُخبة — الهجرة 001: المخطط الأساسي على Supabase
-- تُنفَّذ مرة واحدة في Supabase > SQL Editor.
-- الحسابات وكلمات المرور تديرها Supabase Auth (جدول auth.users)،
-- ولا تُخزَّن كلمات مرور في جداولنا إطلاقاً.
-- ============================================================

-- ---------- الجداول ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  display_name text,
  birth_year int check (birth_year between 1950 and 2025),
  country text default 'اليمن',
  grade text,
  school_name text,
  role text not null default 'student' check (role in ('student', 'teacher', 'owner')),
  points int not null default 0,
  level_name text not null default 'مبتدئ',
  is_verified boolean not null default false,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.learning_preferences (
  id bigint generated always as identity primary key,
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  difficult_subject text,
  favorite_subjects text,
  learning_style text,
  current_level text,
  target_grade text,
  generated_plan jsonb
);

create table public.books (
  id bigint generated always as identity primary key,
  title text not null,
  stage_id text not null,
  grade text not null,
  subject_id text not null,
  chapters jsonb,
  pages jsonb,
  created_at timestamptz not null default now()
);

create table public.quiz_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  score int not null check (score >= 0),
  total_questions int not null check (total_questions between 1 and 200),
  weak_topics jsonb,
  created_at timestamptz not null default now(),
  check (score <= total_questions)
);

create table public.competitions (
  id bigint generated always as identity primary key,
  title text not null,
  subject text not null,
  grade text not null,
  mode text default 'solo',
  duration_seconds int default 60,
  status text default 'open',
  created_at timestamptz not null default now()
);

create table public.community_posts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  likes_count int not null default 0,
  is_flagged boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.direct_messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  message_text text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid,
  action text not null,
  details text,
  created_at timestamptz not null default now()
);

-- ---------- إنشاء الملف الشخصي تلقائياً عند التسجيل ----------
-- مهم أمنياً: الدور والنقاط والتوثيق لا تُؤخذ من بيانات المستخدم أبداً.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  fn text := left(coalesce(m->>'first_name', ''), 100);
  ln text := left(coalesce(m->>'last_name', ''), 100);
  byear int := case when (m->>'birth_year') ~ '^[0-9]{4}$'
                  and (m->>'birth_year')::int between 1950 and 2025
             then (m->>'birth_year')::int end;
begin
  insert into public.profiles (id, first_name, last_name, display_name, birth_year, country, grade, school_name)
  values (new.id, fn, ln, nullif(trim(fn || ' ' || ln), ''), byear,
          left(coalesce(nullif(m->>'country', ''), 'اليمن'), 100),
          left(m->>'grade', 120), left(m->>'school_name', 180));

  insert into public.learning_preferences (user_id, difficult_subject, favorite_subjects, learning_style, current_level, target_grade)
  values (new.id, left(m->>'difficult_subject', 200), left(m->>'favorite_subjects', 200),
          left(m->>'learning_style', 100), left(m->>'current_level', 100), left(m->>'target_grade', 100));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- دالة التحقق من المالكة ----------
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'owner' and not is_suspended
  );
$$;

-- ---------- الصلاحيات على مستوى الأعمدة والجداول ----------
revoke all on all tables in schema public from anon, authenticated;

grant select on public.books to anon, authenticated;
grant select on public.competitions to authenticated;
grant select on public.profiles to authenticated;
-- المستخدم لا يعدّل role/points/is_verified/is_suspended: هذه تتم من الخادم فقط
grant update (first_name, last_name, display_name, country, grade, school_name) on public.profiles to authenticated;
grant select, insert, update on public.learning_preferences to authenticated;
grant select, insert on public.quiz_results to authenticated;
grant select, update, delete on public.community_posts to authenticated;
grant select on public.direct_messages to authenticated;
grant select on public.audit_logs to authenticated;
grant insert, update, delete on public.books to authenticated;
grant insert, update, delete on public.competitions to authenticated;

-- ---------- سياسات الأمان (RLS) ----------
alter table public.profiles enable row level security;
alter table public.learning_preferences enable row level security;
alter table public.books enable row level security;
alter table public.quiz_results enable row level security;
alter table public.competitions enable row level security;
alter table public.community_posts enable row level security;
alter table public.direct_messages enable row level security;
alter table public.audit_logs enable row level security;

create policy profiles_select_own on public.profiles
  for select to authenticated using (id = auth.uid());
create policy profiles_select_owner on public.profiles
  for select to authenticated using (public.is_owner());
create policy profiles_update_own on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy prefs_own on public.learning_preferences
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy books_read on public.books
  for select to anon, authenticated using (true);
create policy books_owner_write on public.books
  for all to authenticated using (public.is_owner()) with check (public.is_owner());

create policy quiz_select_own on public.quiz_results
  for select to authenticated using (user_id = auth.uid());
create policy quiz_select_owner on public.quiz_results
  for select to authenticated using (public.is_owner());
create policy quiz_insert_own on public.quiz_results
  for insert to authenticated with check (user_id = auth.uid());

create policy competitions_read on public.competitions
  for select to authenticated using (true);
create policy competitions_owner_write on public.competitions
  for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- المجتمع والرسائل المباشرة: لا توجد سياسة إدخال عمداً.
-- لن يُفتح الإرسال للطلاب (وبينهم قاصرون) قبل تصميم الإشراف والحماية.
create policy posts_read on public.community_posts
  for select to authenticated
  using (not is_flagged or user_id = auth.uid() or public.is_owner());
create policy posts_owner_moderate on public.community_posts
  for update to authenticated using (public.is_owner()) with check (public.is_owner());
create policy posts_owner_delete on public.community_posts
  for delete to authenticated using (public.is_owner());

create policy dm_read_own on public.direct_messages
  for select to authenticated using (sender_id = auth.uid() or receiver_id = auth.uid());

create policy audit_owner_read on public.audit_logs
  for select to authenticated using (public.is_owner());

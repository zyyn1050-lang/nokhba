-- Persistent public site settings, editable only by the authenticated owner.
create table if not exists public.site_settings (
  id text primary key check (id = 'main'),
  tagline text not null default 'تعلّم اليوم، وتفوّق غداً',
  founder_name text not null default 'مؤسسة ومطورة منصة NOKHBA',
  founder_bio text not null default 'تأسست منصة NOKHBA | نُخبة برؤية تعليمية تهدف إلى تمكين طلاب المنهج اليمني من الأول الابتدائي وحتى الثالث الثانوي بأدوات رقمية مجانية وتفاعلية.',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

alter table public.site_settings enable row level security;

grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;

create policy site_settings_public_read
on public.site_settings for select
to anon, authenticated
using (true);

create policy site_settings_owner_insert
on public.site_settings for insert
to authenticated
with check ((select private.is_owner()));

create policy site_settings_owner_update
on public.site_settings for update
to authenticated
using ((select private.is_owner()))
with check ((select private.is_owner()));

insert into public.site_settings (id)
values ('main')
on conflict (id) do nothing;

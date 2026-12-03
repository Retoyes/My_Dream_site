-- RETOYES: editable "Latest traces" block
-- Run once in Supabase SQL Editor.

create table if not exists public.recent_traces (
  id uuid primary key default gen_random_uuid(),
  title_ru text not null default '',
  title_uk text not null default '',
  title_en text not null default '',
  body_ru text not null default '',
  body_uk text not null default '',
  body_en text not null default '',
  event_date date not null default current_date,
  sort_order integer not null default 100,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists recent_traces_public_order_idx
  on public.recent_traces (is_published, sort_order, event_date desc);

create or replace function public.is_retoyes_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    exists (
      select 1
      from public.admin_users au
      where au.user_id = auth.uid()
    )
    or exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and lower(coalesce(p.role, '')) = 'owner'
    );
$$;

revoke all on function public.is_retoyes_admin() from public;
grant execute on function public.is_retoyes_admin() to anon, authenticated;

create or replace function public.set_recent_traces_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists recent_traces_set_updated_at on public.recent_traces;
create trigger recent_traces_set_updated_at
before update on public.recent_traces
for each row execute function public.set_recent_traces_updated_at();

alter table public.recent_traces enable row level security;

drop policy if exists "Published traces are visible to everyone" on public.recent_traces;
create policy "Published traces are visible to everyone"
on public.recent_traces
for select
to anon, authenticated
using (is_published = true or public.is_retoyes_admin());

drop policy if exists "Admins can insert traces" on public.recent_traces;
create policy "Admins can insert traces"
on public.recent_traces
for insert
to authenticated
with check (public.is_retoyes_admin());

drop policy if exists "Admins can update traces" on public.recent_traces;
create policy "Admins can update traces"
on public.recent_traces
for update
to authenticated
using (public.is_retoyes_admin())
with check (public.is_retoyes_admin());

drop policy if exists "Admins can delete traces" on public.recent_traces;
create policy "Admins can delete traces"
on public.recent_traces
for delete
to authenticated
using (public.is_retoyes_admin());

-- Initial entries currently displayed in the homepage's static HTML.
insert into public.recent_traces
  (title_ru, title_uk, title_en, body_ru, body_uk, body_en, event_date, sort_order, is_published)
select
  'Первый макет новой главной',
  'Перший макет нової головної',
  'First draft of the new homepage',
  'Появился первый макет новой главной.',
  'З''явився перший макет нової головної.',
  'The first draft of the new home page appeared.',
  date '2026-12-01', 10, true
where not exists (
  select 1 from public.recent_traces where title_ru = 'Первый макет новой главной'
);

insert into public.recent_traces
  (title_ru, title_uk, title_en, body_ru, body_uk, body_en, event_date, sort_order, is_published)
select
  'Выбраны цвета ночи',
  'Обрано кольори ночі',
  'The colours of the night',
  'Выбраны цвета ночи.',
  'Обрано кольори ночі.',
  'The colours of the night were chosen.',
  date '2026-12-01', 20, true
where not exists (
  select 1 from public.recent_traces where title_ru = 'Выбраны цвета ночи'
);

insert into public.recent_traces
  (title_ru, title_uk, title_en, body_ru, body_uk, body_en, event_date, sort_order, is_published)
select
  'Старый сайт решено сохранить',
  'Старий сайт вирішено зберегти',
  'We decided to keep the old site',
  'Старый сайт решено сохранить.',
  'Старий сайт вирішено зберегти.',
  'We decided to keep the old site.',
  date '2026-12-01', 30, true
where not exists (
  select 1 from public.recent_traces where title_ru = 'Старый сайт решено сохранить'
);

-- Table privileges are separate from RLS policies.
grant select on table public.recent_traces to anon, authenticated;
grant insert, update, delete on table public.recent_traces to authenticated;

-- RETOYES global broadcast
create table if not exists public.site_broadcasts (
  id bigint generated always as identity primary key,
  message text not null check (char_length(message) between 1 and 500),
  sender_label text not null default 'RETOYES' check (char_length(sender_label) <= 40),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  expires_at timestamptz
);

alter table public.site_broadcasts enable row level security;

grant select on public.site_broadcasts to anon, authenticated;
grant insert, update, delete on public.site_broadcasts to authenticated;

drop policy if exists "Anyone can read active broadcasts" on public.site_broadcasts;
drop policy if exists "Admins manage broadcasts" on public.site_broadcasts;
drop policy if exists "Admins update broadcasts" on public.site_broadcasts;
drop policy if exists "Admins delete broadcasts" on public.site_broadcasts;

create policy "Anyone can read active broadcasts"
on public.site_broadcasts for select
to anon, authenticated
using (is_active = true or public.is_admin());

create policy "Admins manage broadcasts"
on public.site_broadcasts for insert
to authenticated
with check (public.is_admin());

create policy "Admins update broadcasts"
on public.site_broadcasts for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_broadcasts'
  ) then
    alter publication supabase_realtime add table public.site_broadcasts;
  end if;
end $$;
create policy "Admins delete broadcasts"
on public.site_broadcasts for delete
to authenticated
using (public.is_admin());

-- RETOYES moderation: role management and profile reports
-- Run this whole file in the Supabase SQL Editor.

create table if not exists public.profile_reports (
  id bigint generated always as identity primary key,
  reporter_user_id uuid not null references auth.users(id) on delete cascade,
  target_user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('harassment','spam','inappropriate','impersonation','other')),
  details text not null default '' check (char_length(details) <= 1000),
  status text not null default 'pending' check (status in ('pending','reviewed','dismissed')),
  created_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  constraint profile_reports_no_self_report check (reporter_user_id <> target_user_id)
);

create index if not exists profile_reports_pending_created_idx
  on public.profile_reports(status, created_at);

create unique index if not exists profile_reports_one_pending_per_pair_idx
  on public.profile_reports(reporter_user_id, target_user_id)
  where status = 'pending';

alter table public.profile_reports enable row level security;
grant select, insert, update on public.profile_reports to authenticated;
grant usage, select on sequence public.profile_reports_id_seq to authenticated;

drop policy if exists "Users submit profile reports" on public.profile_reports;
drop policy if exists "Admins read profile reports" on public.profile_reports;
drop policy if exists "Admins review profile reports" on public.profile_reports;

create policy "Users submit profile reports"
on public.profile_reports for insert to authenticated
with check (
  reporter_user_id = auth.uid()
  and status = 'pending'
  and reviewed_by is null
  and reviewed_at is null
  and reporter_user_id <> target_user_id
);

create policy "Admins read profile reports"
on public.profile_reports for select to authenticated
using (public.is_admin());

create policy "Admins review profile reports"
on public.profile_reports for update to authenticated
using (public.is_admin())
with check (public.is_admin());

create or replace function public.admin_set_profile_role(p_user_id uuid, p_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Not authorized';
  end if;

  if p_role not in ('user', 'friend') then
    raise exception 'Unsupported role';
  end if;

  if exists (
    select 1 from public.profiles
    where id = p_user_id
      and lower(coalesce(role, 'user')) in ('owner', 'admin')
  ) then
    raise exception 'Cannot change owner or admin role';
  end if;

  update public.profiles
  set role = p_role,
      is_friend = (p_role = 'friend')
  where id = p_user_id;

  if not found then
    raise exception 'Profile not found';
  end if;
end;
$$;

revoke all on function public.admin_set_profile_role(uuid, text) from public;
grant execute on function public.admin_set_profile_role(uuid, text) to authenticated;

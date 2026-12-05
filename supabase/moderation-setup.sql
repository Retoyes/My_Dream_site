-- RETOYES moderation: report queue, audit history, and account access controls.
-- Run the entire file in Supabase SQL Editor.

create table if not exists public.profile_reports (
 id bigint generated always as identity primary key,
 reporter_user_id uuid not null references auth.users(id) on delete cascade,
 target_user_id uuid not null references auth.users(id) on delete cascade,
 reason text not null check(reason in ('harassment','spam','inappropriate','impersonation','other')),
 details text not null default '' check(char_length(details)<=1000),
 status text not null default 'pending' check(status in ('pending','reviewed','dismissed')),
 created_at timestamptz not null default now(),
 reviewed_by uuid references auth.users(id) on delete set null,
 reviewed_at timestamptz,
 constraint profile_reports_no_self_report check(reporter_user_id<>target_user_id)
);
create index if not exists profile_reports_pending_created_idx on public.profile_reports(status,created_at);
create unique index if not exists profile_reports_one_pending_per_pair_idx on public.profile_reports(reporter_user_id,target_user_id) where status='pending';

alter table public.profiles
 add column if not exists is_blocked boolean not null default false,
 add column if not exists blocked_reason text,
 add column if not exists blocked_at timestamptz;

create table if not exists public.profile_moderation_actions(
 id bigint generated always as identity primary key,
 target_user_id uuid not null references auth.users(id) on delete cascade,
 admin_user_id uuid not null references auth.users(id) on delete restrict,
 report_id bigint references public.profile_reports(id) on delete set null,
 action text not null check(action in ('warning','role_demoted','blocked','unblocked','dismissed','no_action')),
 note text not null default '' check(char_length(note)<=1000),
 created_at timestamptz not null default now()
);
create index if not exists profile_moderation_actions_target_created_idx on public.profile_moderation_actions(target_user_id,created_at desc);

alter table public.profile_reports enable row level security;
alter table public.profile_moderation_actions enable row level security;
grant select,insert,update on public.profile_reports to authenticated;
grant usage,select on sequence public.profile_reports_id_seq to authenticated;
grant select on public.profile_moderation_actions to authenticated;
grant usage,select on sequence public.profile_moderation_actions_id_seq to authenticated;

drop policy if exists "Users submit profile reports" on public.profile_reports;
drop policy if exists "Admins read profile reports" on public.profile_reports;
drop policy if exists "Admins review profile reports" on public.profile_reports;
create policy "Users submit profile reports" on public.profile_reports for insert to authenticated
with check(reporter_user_id=auth.uid() and status='pending' and reviewed_by is null and reviewed_at is null and reporter_user_id<>target_user_id);
create policy "Admins read profile reports" on public.profile_reports for select to authenticated using(public.is_admin());
create policy "Admins review profile reports" on public.profile_reports for update to authenticated using(public.is_admin()) with check(public.is_admin());

drop policy if exists "Users read own moderation actions" on public.profile_moderation_actions;
drop policy if exists "Admins read moderation actions" on public.profile_moderation_actions;
create policy "Users read own moderation actions" on public.profile_moderation_actions for select to authenticated using(target_user_id=auth.uid());
create policy "Admins read moderation actions" on public.profile_moderation_actions for select to authenticated using(public.is_admin());

create or replace function public.admin_list_profile_moderation()
returns table(id uuid,nickname text,role text,is_friend boolean,is_blocked boolean)
language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() then raise exception 'Not authorized'; end if;
 return query select p.id,coalesce(p.nickname,''),coalesce(p.role,'user'),coalesce(p.is_friend,false),coalesce(p.is_blocked,false)
 from public.profiles p where lower(coalesce(p.role,'user')) not in ('owner','admin') order by p.created_at asc;
end;$$;

create or replace function public.admin_set_profile_role(p_user_id uuid,p_role text)
returns void language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() then raise exception 'Not authorized'; end if;
 if p_role not in ('user','friend') then raise exception 'Unsupported role'; end if;
 if exists(select 1 from public.profiles where id=p_user_id and lower(coalesce(role,'user')) in ('owner','admin')) then raise exception 'Cannot change owner or admin role'; end if;
 update public.profiles set role=p_role,is_friend=(p_role='friend') where id=p_user_id;
 if not found then raise exception 'Profile not found'; end if;
end;$$;

create or replace function public.admin_set_profile_block(p_user_id uuid,p_blocked boolean,p_reason text default '')
returns void language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() then raise exception 'Not authorized'; end if;
 if exists(select 1 from public.profiles where id=p_user_id and lower(coalesce(role,'user')) in ('owner','admin')) then raise exception 'Cannot block owner or admin'; end if;
 update public.profiles set is_blocked=p_blocked,blocked_reason=case when p_blocked then left(coalesce(p_reason,''),500) else null end,blocked_at=case when p_blocked then now() else null end where id=p_user_id;
 if not found then raise exception 'Profile not found'; end if;
 insert into public.profile_moderation_actions(target_user_id,admin_user_id,action,note) values(p_user_id,auth.uid(),case when p_blocked then 'blocked' else 'unblocked' end,left(coalesce(p_reason,''),1000));
end;$$;

create or replace function public.admin_resolve_profile_report(p_report_id bigint,p_action text,p_note text default '')
returns void language plpgsql security definer set search_path=public as $$
declare r public.profile_reports%rowtype; target_role text;
begin
 if not public.is_admin() then raise exception 'Not authorized'; end if;
 if p_action not in ('dismiss','no_action','warn','demote','block') then raise exception 'Unsupported moderation action'; end if;
 select * into r from public.profile_reports where id=p_report_id for update;
 if not found or r.status<>'pending' then raise exception 'Report is no longer pending'; end if;
 select lower(coalesce(role,'user')) into target_role from public.profiles where id=r.target_user_id;
 if target_role in ('owner','admin') and p_action in ('demote','block') then raise exception 'Cannot apply this action to owner or admin'; end if;
 update public.profile_reports set status=case when p_action='dismiss' then 'dismissed' else 'reviewed' end,reviewed_by=auth.uid(),reviewed_at=now() where id=p_report_id;
 if p_action='demote' then update public.profiles set role='user',is_friend=false where id=r.target_user_id;
 elsif p_action='block' then update public.profiles set is_blocked=true,blocked_reason=left(coalesce(p_note,''),500),blocked_at=now() where id=r.target_user_id;
 end if;
 insert into public.profile_moderation_actions(target_user_id,admin_user_id,report_id,action,note)
 values(r.target_user_id,auth.uid(),r.id,case p_action when 'dismiss' then 'dismissed' when 'no_action' then 'no_action' when 'warn' then 'warning' when 'demote' then 'role_demoted' when 'block' then 'blocked' end,left(coalesce(p_note,''),1000));
end;$$;

revoke all on function public.admin_list_profile_moderation() from public;
revoke all on function public.admin_set_profile_role(uuid,text) from public;
revoke all on function public.admin_set_profile_block(uuid,boolean,text) from public;
revoke all on function public.admin_resolve_profile_report(bigint,text,text) from public;
grant execute on function public.admin_list_profile_moderation() to authenticated;
grant execute on function public.admin_set_profile_role(uuid,text) to authenticated;
grant execute on function public.admin_set_profile_block(uuid,boolean,text) to authenticated;
grant execute on function public.admin_resolve_profile_report(bigint,text,text) to authenticated;

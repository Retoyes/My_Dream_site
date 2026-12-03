-- RETOYES security audit (READ ONLY)
-- Run this in Supabase SQL Editor. It does not change data, policies, grants or functions.
-- Run each SELECT separately if the SQL editor displays only the final result set.

-- 1) Public tables: RLS enabled/forced and table kind.
select
  n.nspname as schema_name,
  c.relname as table_name,
  c.relkind as relation_kind,
  c.relrowsecurity as rls_enabled,
  c.relforcerowsecurity as rls_forced
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p', 'v', 'm')
order by c.relname;

-- 2) All policies in public, including their exact USING / WITH CHECK expressions.
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual as using_expression,
  with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- 3) Explicit table privileges granted to browser-facing roles.
select
  table_schema,
  table_name,
  grantee,
  privilege_type,
  is_grantable
from information_schema.table_privileges
where table_schema = 'public'
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by table_name, grantee, privilege_type;

-- 4) Public functions: SECURITY DEFINER status, search_path configuration,
--    ACL and full definition. Pay particular attention to functions callable
--    by anon/authenticated and to functions that change roles or content.
select
  p.oid::regprocedure as function_signature,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  p.proacl as function_acl,
  pg_get_functiondef(p.oid) as definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.prokind in ('f', 'p')
order by p.proname, p.oid::regprocedure::text;

-- 5) Triggers on public tables (useful for finding hidden role/content changes).
select
  event_object_table as table_name,
  trigger_name,
  action_timing,
  event_manipulation,
  action_statement
from information_schema.triggers
where trigger_schema = 'public'
order by event_object_table, trigger_name;

-- 6) Column-level privileges, if any. These can override assumptions based only
--    on table-level grants.
select
  table_name,
  column_name,
  grantee,
  privilege_type,
  is_grantable
from information_schema.column_privileges
where table_schema = 'public'
  and grantee in ('anon', 'authenticated', 'PUBLIC')
order by table_name, column_name, grantee, privilege_type;

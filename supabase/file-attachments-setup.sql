-- RETOYES file attachments for Memories and Our Works
-- Run this entire script once in Supabase SQL Editor.

alter table public.memories
  add column if not exists file_url text,
  add column if not exists file_name text,
  add column if not exists file_type text,
  add column if not exists file_size bigint;

alter table public.works
  add column if not exists file_url text,
  add column if not exists file_name text,
  add column if not exists file_type text,
  add column if not exists file_size bigint;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('retoyes-files', 'retoyes-files', true, 26214400, array[
  'image/jpeg','image/png','image/webp','image/gif','application/pdf','text/plain','text/markdown',
  'application/zip','application/x-zip-compressed','application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'
])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists "RETOYES files are publicly readable" on storage.objects;
drop policy if exists "RETOYES members upload files" on storage.objects;
drop policy if exists "RETOYES members update own files" on storage.objects;
drop policy if exists "RETOYES members delete own files" on storage.objects;

create policy "RETOYES files are publicly readable" on storage.objects
for select to public using (bucket_id='retoyes-files');

create policy "RETOYES members upload files" on storage.objects
for insert to authenticated with check (
  bucket_id='retoyes-files'
  and (public.is_admin() or exists (
    select 1 from public.profiles p where p.id=auth.uid()
      and (coalesce(p.is_friend,false) or lower(coalesce(p.role,''))='friend')
      and coalesce(p.is_active,true)
  ))
  and (storage.foldername(name))[1]=auth.uid()::text
);

create policy "RETOYES members update own files" on storage.objects
for update to authenticated
using (bucket_id='retoyes-files' and (public.is_admin() or (storage.foldername(name))[1]=auth.uid()::text))
with check (bucket_id='retoyes-files' and (public.is_admin() or (storage.foldername(name))[1]=auth.uid()::text));

create policy "RETOYES members delete own files" on storage.objects
for delete to authenticated using (bucket_id='retoyes-files' and (public.is_admin() or (storage.foldername(name))[1]=auth.uid()::text));

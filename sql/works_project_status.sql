-- Our Works: add a lifecycle status to each publication.
-- Existing rows are marked as released so the current board remains unchanged.
alter table public.works
  add column if not exists project_status text not null default 'release';

alter table public.works
  drop constraint if exists works_project_status_check;

alter table public.works
  add constraint works_project_status_check
  check (project_status in ('release', 'wip', 'abandoned'));

comment on column public.works.project_status is
  'Author-managed project lifecycle: release, wip, or abandoned.';

-- Brand Advantage: workspaces, cases and evidence, with row-level security.
-- Every table is locked to members of the owning workspace. The app never uses a service key,
-- so these policies are the wall between one client's evidence and another's.

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by uuid not null references auth.users (id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table public.workspace_members (
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table public.cases (
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  id text not null check (id ~ '^[A-Za-z0-9_-]{1,64}$'),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid(),
  primary key (workspace_id, id)
);

create table public.case_sources (
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  case_id text not null check (case_id ~ '^[A-Za-z0-9_-]{1,64}$'),
  id text not null check (id ~ '^[A-Za-z0-9_-]{1,64}$'),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (workspace_id, case_id, id)
);

create table public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  model text not null,
  input_chars integer not null,
  output_chars integer not null,
  created_at timestamptz not null default now()
);
create index ai_usage_user_time on public.ai_usage (user_id, created_at desc);

-- Membership test used by every policy. Security definer so it can read the members table
-- without recursing through that table's own policy.
create or replace function public.is_member(ws uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.workspace_members m where m.workspace_id = ws and m.user_id = auth.uid());
$$;

-- Gives a signed-in user their first workspace and returns the workspace they work in.
create or replace function public.ensure_workspace() returns uuid
language plpgsql security definer set search_path = '' as $$
declare ws uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select m.workspace_id into ws from public.workspace_members m where m.user_id = auth.uid() order by m.created_at limit 1;
  if ws is null then
    insert into public.workspaces (name, created_by) values ('My workspace', auth.uid()) returning id into ws;
    insert into public.workspace_members (workspace_id, user_id, role) values (ws, auth.uid(), 'owner');
  end if;
  return ws;
end;
$$;

revoke all on function public.is_member(uuid) from public, anon;
revoke all on function public.ensure_workspace() from public, anon;
grant execute on function public.is_member(uuid) to authenticated;
grant execute on function public.ensure_workspace() to authenticated;

-- Table access for signed-in users. Row-level security below decides which rows they can see.
-- Anonymous visitors get nothing. Workspaces and memberships are written only by ensure_workspace().
grant select on public.workspaces, public.workspace_members to authenticated;
grant select, insert, update, delete on public.cases, public.case_sources to authenticated;
grant select, insert on public.ai_usage to authenticated;
grant usage, select on all sequences in schema public to authenticated;

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.cases enable row level security;
alter table public.case_sources enable row level security;
alter table public.ai_usage enable row level security;

-- Workspaces and memberships are created only through ensure_workspace(); members may read them.
create policy workspaces_read on public.workspaces for select to authenticated using (public.is_member(id));
create policy members_read on public.workspace_members for select to authenticated using (user_id = auth.uid());

create policy cases_all on public.cases for all to authenticated
  using (public.is_member(workspace_id)) with check (public.is_member(workspace_id));
create policy sources_all on public.case_sources for all to authenticated
  using (public.is_member(workspace_id)) with check (public.is_member(workspace_id));

create policy usage_read on public.ai_usage for select to authenticated using (user_id = auth.uid());
create policy usage_write on public.ai_usage for insert to authenticated
  with check (user_id = auth.uid() and public.is_member(workspace_id));

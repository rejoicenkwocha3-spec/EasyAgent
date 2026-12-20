-- EasyAgent schema. Run in Supabase SQL editor (or `supabase db push`).
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','pro')),
  status text not null default 'trialing',
  credits_total integer not null default 500,
  credits_used integer not null default 0,
  period_start timestamptz not null default now(),
  period_end timestamptz not null default (now() + interval '7 days'),
  stripe_customer_id text, stripe_subscription_id text, last_event_id text,
  updated_at timestamptz not null default now()
);

create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, role_slug text, instructions text not null default '',
  approval_required boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  agent_id uuid references public.agents(id) on delete set null,
  title text not null default 'New chat', created_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null, credits integer not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.routines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  agent_id uuid references public.agents(id) on delete cascade,
  name text not null, prompt text not null,
  schedule text not null default 'manual' check (schedule in ('manual','daily','weekly','monthly')),
  enabled boolean not null default true, last_run_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  routine_id uuid references public.routines(id) on delete cascade,
  status text not null default 'done', title text, summary text, output text, credits integer not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  run_id uuid references public.runs(id) on delete cascade,
  title text not null, content text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  decided_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null, created_at timestamptz not null default now()
);
create table if not exists public.integration_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null, created_at timestamptz not null default now(),
  unique (user_id, provider)
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits integer not null, meta jsonb, created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact', name text, email text not null, company text, message text,
  created_at timestamptz not null default now()
);

-- Row Level Security
do $$ declare t text; begin
  foreach t in array array['profiles','subscriptions','agents','conversations','messages','routines','runs','approvals','memories','integration_requests','usage_events','notifications','contact_messages'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- profiles: id is the owner column
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- subscriptions & usage: read only; written by the service role
create policy "own subscription read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
-- full CRUD on own rows
do $$ declare t text; begin
  foreach t in array array['agents','conversations','messages','routines','runs','approvals','memories','integration_requests','notifications'] loop
    execute format('create policy "own rows select" on public.%I for select using (auth.uid() = user_id)', t);
    execute format('create policy "own rows insert" on public.%I for insert with check (auth.uid() = user_id)', t);
    execute format('create policy "own rows update" on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
    execute format('create policy "own rows delete" on public.%I for delete using (auth.uid() = user_id)', t);
  end loop;
end $$;
-- contact_messages: no client policies at all (inserted only by the server with the service role)

-- New user bootstrap
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
    on conflict (id) do nothing;
  insert into public.subscriptions (user_id) values (new.id) on conflict (user_id) do nothing;
  insert into public.notifications (user_id, title, body) values (new.id, 'Welcome to EasyAgent', 'Your free credits are ready. Pick a role template to hire your first agent.');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomic credit spend. Callable only with the service role.
create or replace function public.consume_credits(p_user uuid, p_amount integer, p_kind text, p_meta jsonb default null)
returns integer language plpgsql security definer set search_path = public as $$
declare remaining integer;
begin
  update public.subscriptions set credits_used = credits_used + p_amount, updated_at = now()
   where user_id = p_user and credits_used + p_amount <= credits_total and period_end > now()
   returning credits_total - credits_used into remaining;
  if remaining is null then return -1; end if;
  insert into public.usage_events (user_id, kind, credits, meta) values (p_user, p_kind, p_amount, p_meta);
  return remaining;
end $$;
revoke all on function public.consume_credits(uuid, integer, text, jsonb) from public, anon, authenticated;
grant execute on function public.consume_credits(uuid, integer, text, jsonb) to service_role;

create index if not exists idx_messages_conv on public.messages(conversation_id, created_at);
create index if not exists idx_usage_user on public.usage_events(user_id, created_at);
create index if not exists idx_approvals_user on public.approvals(user_id, status);

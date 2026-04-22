-- HandyClone database schema
-- Run in Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- ---------- ENUMS ----------
do $$ begin
  create type user_role as enum ('client', 'handyman');
exception when duplicate_object then null; end $$;

do $$ begin
  create type task_status as enum ('open', 'in_progress', 'completed', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type bid_status as enum ('pending', 'accepted', 'rejected', 'withdrawn');
exception when duplicate_object then null; end $$;

-- ---------- USERS ----------
-- Mirrors auth.users; linked via id.
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email varchar not null unique,
  full_name varchar,
  role user_role not null default 'client',
  bio text,
  avatar_url text,
  phone varchar,
  city varchar,
  hourly_rate numeric(10, 2),
  rating_avg numeric(3, 2) default 0,
  rating_count int default 0,
  created_at timestamptz not null default now()
);

-- ---------- CATEGORIES ----------
create table if not exists public.categories (
  id serial primary key,
  slug varchar not null unique,
  name varchar not null,
  icon varchar
);

insert into public.categories (slug, name, icon) values
  ('furniture', 'Збірка меблів', 'hammer'),
  ('cleaning', 'Прибирання', 'sparkles'),
  ('handyman', 'Дрібний ремонт', 'wrench'),
  ('moving',   'Переїзд',       'truck'),
  ('mounting', 'Монтаж техніки', 'tv'),
  ('plumbing', 'Сантехніка',    'droplet'),
  ('electric', 'Електрика',     'bolt'),
  ('painting', 'Фарбування',    'brush')
on conflict (slug) do nothing;

-- ---------- TASKS ----------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.users(id) on delete cascade,
  category_id int references public.categories(id),
  title varchar not null,
  description text not null,
  address varchar,
  lat double precision,
  lng double precision,
  scheduled_at timestamptz,
  budget numeric(10, 2),
  status task_status not null default 'open',
  accepted_bid_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_status_idx on public.tasks(status);
create index if not exists tasks_category_idx on public.tasks(category_id);
create index if not exists tasks_client_idx on public.tasks(client_id);

-- ---------- BIDS ----------
create table if not exists public.bids (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  handyman_id uuid not null references public.users(id) on delete cascade,
  message text,
  price numeric(10, 2) not null,
  status bid_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (task_id, handyman_id)
);

create index if not exists bids_task_idx on public.bids(task_id);
create index if not exists bids_handyman_idx on public.bids(handyman_id);

-- ---------- MESSAGES ----------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  sender_id uuid not null references public.users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists messages_task_idx on public.messages(task_id, created_at);

-- ---------- REVIEWS ----------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  reviewer_id uuid not null references public.users(id) on delete cascade,
  reviewee_id uuid not null references public.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (task_id, reviewer_id)
);

-- ---------- RLS ----------
alter table public.users      enable row level security;
alter table public.tasks      enable row level security;
alter table public.bids       enable row level security;
alter table public.messages   enable row level security;
alter table public.reviews    enable row level security;
alter table public.categories enable row level security;

-- Users: readable by anyone; user can update own row.
drop policy if exists "users_read_all" on public.users;
create policy "users_read_all" on public.users for select using (true);

drop policy if exists "users_update_self" on public.users;
create policy "users_update_self" on public.users for update using (auth.uid() = id);

drop policy if exists "users_insert_self" on public.users;
create policy "users_insert_self" on public.users for insert with check (auth.uid() = id);

-- Categories: public read.
drop policy if exists "categories_read_all" on public.categories;
create policy "categories_read_all" on public.categories for select using (true);

-- Tasks: open tasks visible to all authed users; client sees own tasks.
drop policy if exists "tasks_read" on public.tasks;
create policy "tasks_read" on public.tasks for select using (
  status = 'open' or client_id = auth.uid()
);

drop policy if exists "tasks_insert_own" on public.tasks;
create policy "tasks_insert_own" on public.tasks for insert with check (client_id = auth.uid());

drop policy if exists "tasks_update_own" on public.tasks;
create policy "tasks_update_own" on public.tasks for update using (client_id = auth.uid());

-- Bids: task owner and bidding handyman can read; handyman inserts own bid.
drop policy if exists "bids_read" on public.bids;
create policy "bids_read" on public.bids for select using (
  handyman_id = auth.uid()
  or exists (select 1 from public.tasks t where t.id = task_id and t.client_id = auth.uid())
);

drop policy if exists "bids_insert_own" on public.bids;
create policy "bids_insert_own" on public.bids for insert with check (handyman_id = auth.uid());

drop policy if exists "bids_update_own" on public.bids;
create policy "bids_update_own" on public.bids for update using (handyman_id = auth.uid());

-- Messages: only task participants.
drop policy if exists "messages_read" on public.messages;
create policy "messages_read" on public.messages for select using (
  sender_id = auth.uid()
  or exists (
    select 1 from public.tasks t
    where t.id = task_id
      and (t.client_id = auth.uid()
           or exists (select 1 from public.bids b where b.task_id = t.id and b.handyman_id = auth.uid()))
  )
);

drop policy if exists "messages_insert_own" on public.messages;
create policy "messages_insert_own" on public.messages for insert with check (sender_id = auth.uid());

-- Reviews: public read; reviewer inserts own review.
drop policy if exists "reviews_read_all" on public.reviews;
create policy "reviews_read_all" on public.reviews for select using (true);

drop policy if exists "reviews_insert_own" on public.reviews;
create policy "reviews_insert_own" on public.reviews for insert with check (reviewer_id = auth.uid());

-- Run this entire script in Supabase > SQL Editor > New query.
create extension if not exists "pgcrypto";

create table if not exists public.kitchen_orders (
 id uuid primary key default gen_random_uuid(),
 person text not null, department text, meal text not null,
 qty integer not null default 1, note text, status text default 'New',
 created_at timestamptz default now()
);
create table if not exists public.guest_requests (
 id uuid primary key default gen_random_uuid(),
 person text not null, guest text, service text not null,
 qty integer not null default 1, "when" text, note text, status text default 'New',
 created_at timestamptz default now()
);
create table if not exists public.meeting_bookings (
 id uuid primary key default gen_random_uuid(),
 person text not null, department text, title text not null, room text not null,
 start_at timestamptz not null, end_at timestamptz not null,
 participants integer default 1, status text default 'Booked',
 created_at timestamptz default now()
);

alter table public.kitchen_orders enable row level security;
alter table public.guest_requests enable row level security;
alter table public.meeting_bookings enable row level security;

-- Starter/demo policy: anyone with the site can read/write.
-- Before production use, add Supabase Auth and restrict admin status updates.
create policy "public read kitchen" on public.kitchen_orders for select to anon using (true);
create policy "public add kitchen" on public.kitchen_orders for insert to anon with check (true);
create policy "public update kitchen" on public.kitchen_orders for update to anon using (true) with check (true);
create policy "public read guests" on public.guest_requests for select to anon using (true);
create policy "public add guests" on public.guest_requests for insert to anon with check (true);
create policy "public update guests" on public.guest_requests for update to anon using (true) with check (true);
create policy "public read meetings" on public.meeting_bookings for select to anon using (true);
create policy "public add meetings" on public.meeting_bookings for insert to anon with check (true);
create policy "public update meetings" on public.meeting_bookings for update to anon using (true) with check (true);

grant usage on schema public to anon;
grant select, insert, update on public.kitchen_orders, public.guest_requests, public.meeting_bookings to anon;

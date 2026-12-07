-- Run this once in Supabase → SQL Editor.
-- Three tables for the website forms. The public (anon) key can INSERT only —
-- it can never read, change or delete rows. You read the requests in the
-- Supabase dashboard (Table Editor) or with the service role key.

create table if not exists public.booking_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (char_length(phone) between 7 and 30),
  email       text check (char_length(email) <= 160),
  resort      text,
  room_id     text,
  check_in    date not null,
  check_out   date not null,
  guests      int  not null default 2 check (guests between 1 and 30),
  note        text check (char_length(note) <= 1000),
  status      text not null default 'new',
  constraint dates_ok check (check_out > check_in)
);

create table if not exists public.event_inquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (char_length(phone) between 7 and 30),
  email       text check (char_length(email) <= 160),
  event_type  text not null default 'other',
  event_date  date,
  people      int  not null default 1 check (people between 1 and 5000),
  note        text check (char_length(note) <= 1000),
  status      text not null default 'new'
);

create table if not exists public.voucher_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  phone       text not null check (char_length(phone) between 7 and 30),
  email       text check (char_length(email) <= 160),
  amount_bdt  int  not null check (amount_bdt between 1000 and 1000000),
  recipient   text check (char_length(recipient) <= 120),
  message     text check (char_length(message) <= 500),
  note        text check (char_length(note) <= 1000),
  status      text not null default 'new'
);

-- Row Level Security: on, with an insert-only policy for the public key.
alter table public.booking_requests enable row level security;
alter table public.event_inquiries  enable row level security;
alter table public.voucher_requests enable row level security;

drop policy if exists "public can insert" on public.booking_requests;
drop policy if exists "public can insert" on public.event_inquiries;
drop policy if exists "public can insert" on public.voucher_requests;

create policy "public can insert" on public.booking_requests for insert to anon with check (status = 'new');
create policy "public can insert" on public.event_inquiries  for insert to anon with check (status = 'new');
create policy "public can insert" on public.voucher_requests for insert to anon with check (status = 'new');

-- No select/update/delete policies exist for anon, so those are denied.
revoke all on public.booking_requests, public.event_inquiries, public.voucher_requests from anon;
grant insert on public.booking_requests, public.event_inquiries, public.voucher_requests to anon;

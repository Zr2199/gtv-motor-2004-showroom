create table if not exists public.test_drive_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone_number text not null,
  telegram_username text,
  preferred_model text not null check (
    preferred_model in ('GTV KAIN 1.6T', 'GTV KAIN 2.0T')
  ),
  preferred_date date not null,
  preferred_time text not null,
  preferred_language text not null check (
    preferred_language in ('Khmer', 'English', 'Chinese')
  ),
  message text,
  status text not null default 'new' check (
    status in ('new', 'contacted', 'completed', 'cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_test_drive_requests_updated_at on public.test_drive_requests;
create trigger set_test_drive_requests_updated_at
before update on public.test_drive_requests
for each row
execute function public.set_updated_at();

create index if not exists test_drive_requests_created_at_idx
  on public.test_drive_requests (created_at desc);

create index if not exists test_drive_requests_status_idx
  on public.test_drive_requests (status);

alter table public.test_drive_requests enable row level security;

drop policy if exists "No public read access to test drive requests"
  on public.test_drive_requests;

-- Requests are inserted by the server API with the service role key.
-- Anonymous users should not directly read or write this table.

-- Migration: contact_inquiries table for POST /api/contact (wired in Prompt 5).
-- Security model: RLS enabled with NO anon/public policies. All writes occur
-- exclusively server-side through Next.js API Route using SUPABASE_SERVICE_ROLE_KEY.

create extension if not exists pgcrypto;

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  topic text not null default 'general' check (char_length(trim(topic)) <= 80),
  message text not null check (char_length(trim(message)) between 10 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists contact_inquiries_created_at_idx
  on public.contact_inquiries (created_at desc);

alter table public.contact_inquiries enable row level security;

-- Intentionally no SELECT / INSERT / UPDATE / DELETE policies for `anon` or
-- `authenticated` roles: server-side service role handles validated submissions.

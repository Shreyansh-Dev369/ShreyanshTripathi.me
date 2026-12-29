-- Migration: Harden RLS, grants, and format checks on public.contact_inquiries.
-- Security model:
--   - Anonymous (`anon`) and `authenticated` roles have ZERO privileges and
--     explicit deny policies for SELECT, INSERT, UPDATE, and DELETE.
--   - All writes occur strictly server-side through Next.js POST /api/contact
--     using SUPABASE_SECRET_KEY (or legacy SUPABASE_SERVICE_ROLE_KEY), which
--     maps to `service_role` (BYPASSRLS) so server-side validation, sanitization,
--     honeypot, timing check, and rate limiting cannot be bypassed via PostgREST.

alter table public.contact_inquiries enable row level security;

revoke all on table public.contact_inquiries from public, anon, authenticated;

-- Explicit deny policies so pg_policies clearly documents intent for all operations.
drop policy if exists "deny_anon_auth_select_contact_inquiries"
  on public.contact_inquiries;
create policy "deny_anon_auth_select_contact_inquiries"
  on public.contact_inquiries
  as restrictive
  for select
  to anon, authenticated
  using (false);

drop policy if exists "deny_anon_auth_insert_contact_inquiries"
  on public.contact_inquiries;
create policy "deny_anon_auth_insert_contact_inquiries"
  on public.contact_inquiries
  as restrictive
  for insert
  to anon, authenticated
  with check (false);

drop policy if exists "deny_anon_auth_update_contact_inquiries"
  on public.contact_inquiries;
create policy "deny_anon_auth_update_contact_inquiries"
  on public.contact_inquiries
  as restrictive
  for update
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "deny_anon_auth_delete_contact_inquiries"
  on public.contact_inquiries;
create policy "deny_anon_auth_delete_contact_inquiries"
  on public.contact_inquiries
  as restrictive
  for delete
  to anon, authenticated
  using (false);

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'contact_inquiries_email_format_check'
      and conrelid = 'public.contact_inquiries'::regclass
  ) then
    alter table public.contact_inquiries
      add constraint contact_inquiries_email_format_check
      check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'contact_inquiries_topic_min_length_check'
      and conrelid = 'public.contact_inquiries'::regclass
  ) then
    alter table public.contact_inquiries
      add constraint contact_inquiries_topic_min_length_check
      check (char_length(trim(topic)) between 2 and 80);
  end if;
end $$;

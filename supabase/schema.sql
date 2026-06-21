-- ============================================================================
-- Workspace Jaipur — Supabase Database Schema
-- Run this entire file in the Supabase SQL Editor (Project > SQL Editor > New query)
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Table: leads
-- Stores every requirement submitted via the public lead form / contact form.
-- ----------------------------------------------------------------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  company_name text,
  team_size text,
  workspace_type text,
  preferred_location text,
  budget text,
  move_in_date date,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed', 'lost')),
  created_at timestamptz not null default now()
);

comment on table public.leads is 'Workspace requirement leads submitted by prospective customers.';

-- Helpful indexes for the admin dashboard (search / filter / sort)
create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_preferred_location_idx on public.leads (preferred_location);
create index if not exists leads_workspace_type_idx on public.leads (workspace_type);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- The public anon key should NEVER read leads directly (privacy of customer data).
-- All public writes (form submissions) and all admin reads go through Next.js
-- API routes using the SERVICE ROLE key, which bypasses RLS entirely.
-- We still enable RLS with no public policies as defense-in-depth, in case the
-- anon key is ever used directly against this table.
-- ----------------------------------------------------------------------------
alter table public.leads enable row level security;

-- No insert/select/update/delete policies are created for the `anon` or
-- `authenticated` roles — this table is intentionally only accessible via the
-- service role key from trusted server-side code (API routes).

-- ----------------------------------------------------------------------------
-- Future-ready: workspace_partners table (for when you onboard real inventory)
-- Not used by the MVP UI yet, but included so the schema is ready to extend
-- without a breaking migration later.
-- ----------------------------------------------------------------------------
create table if not exists public.workspace_partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  area text not null,
  workspace_types text[] not null default '{}',
  seat_capacity int,
  price_per_seat numeric,
  contact_name text,
  contact_phone text,
  contact_email text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

comment on table public.workspace_partners is 'Coworking/managed office partners we route leads to. Reserved for future self-serve inventory features.';

alter table public.workspace_partners enable row level security;

-- ----------------------------------------------------------------------------
-- Future-ready: link table to track which partners a lead was routed to
-- ----------------------------------------------------------------------------
create table if not exists public.lead_partner_matches (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  partner_id uuid not null references public.workspace_partners (id) on delete cascade,
  matched_at timestamptz not null default now(),
  notes text
);

alter table public.lead_partner_matches enable row level security;

-- ============================================================================
-- End of schema
-- ============================================================================

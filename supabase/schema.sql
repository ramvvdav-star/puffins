-- Puffins Play School — Supabase Tables for Admissions & Contact Enquiries
-- Run this SQL in your Supabase SQL Editor when connecting persistent storage.

create table if not exists public.admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_id text not null unique,
  parent_name text not null,
  child_name text not null,
  child_dob date not null,
  preferred_program text not null,
  contact_number text not null,
  email text not null,
  preferred_visit_date date,
  message text,
  consent_given boolean not null default true,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  enquiry_id text not null unique,
  name text not null,
  phone text not null,
  email text not null,
  subject text not null,
  message text not null,
  consent_given boolean not null default true,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security and restrict public anonymous reads/writes
alter table public.admission_enquiries enable row level security;
alter table public.contact_messages enable row level security;

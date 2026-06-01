-- ═══════════════════════════════════════════════════════════
-- CUREOMAX CLINIC OS — SUPABASE SCHEMA
-- Run this in Supabase SQL Editor after project creation
-- Enable Row Level Security on ALL tables
-- ═══════════════════════════════════════════════════════════

-- Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ─── ORGANIZATIONS (CLINICS) ────────────────────────────────
create table organizations (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  specialty   text,
  phone       text,
  whatsapp    text,
  email       text,
  address     text,
  city        text,
  logo_url    text,
  plan        text default 'starter' check (plan in ('starter','pro','enterprise')),
  settings    jsonb default '{}',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ─── PROFILES (USERS) ──────────────────────────────────────
create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  org_id      uuid references organizations(id) on delete cascade,
  full_name   text,
  email       text,
  phone       text,
  role        text not null default 'receptionist'
              check (role in ('owner','doctor','receptionist','billing')),
  avatar_url  text,
  is_active   boolean default true,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ─── PATIENTS ──────────────────────────────────────────────
create table patients (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizations(id) on delete cascade,
  name             text not null,
  phone            text not null,
  whatsapp         text,
  email            text,
  age              integer,
  gender           text check (gender in ('male','female','other')),
  address          text,
  city             text,
  chief_complaint  text,
  referring_doctor text,
  status           text default 'active' check (status in ('active','inactive','discharged')),
  risk_flag        boolean default false,
  consent_given    boolean default false,
  consent_at       timestamptz,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- ─── APPOINTMENTS ──────────────────────────────────────────
create table appointments (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizations(id) on delete cascade,
  patient_id       uuid not null references patients(id) on delete cascade,
  doctor_id        uuid references profiles(id),
  scheduled_at     timestamptz not null,
  duration_mins    integer default 30,
  type             text default 'initial'
                   check (type in ('initial','followup','review','procedure')),
  status           text default 'scheduled'
                   check (status in ('scheduled','confirmed','completed','no_show','cancelled')),
  chief_complaint  text,
  notes            text,
  confirmed_at     timestamptz,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- ─── VISIT NOTES (AI-ASSISTED) ─────────────────────────────
create table visit_notes (
  id              uuid primary key default gen_random_uuid(),
  org_id          uuid not null references organizations(id) on delete cascade,
  patient_id      uuid not null references patients(id) on delete cascade,
  appointment_id  uuid references appointments(id),
  doctor_id       uuid not null references profiles(id),
  -- SOAP format
  subjective      text,  -- chief complaint, history
  objective       text,  -- examination findings
  assessment      text,  -- diagnosis / clinical impression
  plan            text,  -- treatment plan
  -- AI workflow
  ai_draft        jsonb,                       -- raw AI output
  input_text      text,                        -- what doctor typed/said
  status          text default 'draft'
                  check (status in ('draft','approved','rejected')),
  approved_at     timestamptz,
  approved_by     uuid references profiles(id),
  -- Safety
  disclaimer_shown boolean default false,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- ─── FOLLOW-UPS ────────────────────────────────────────────
create table follow_ups (
  id              uuid primary key default gen_random_uuid(),
  org_id          uuid not null references organizations(id) on delete cascade,
  patient_id      uuid not null references patients(id) on delete cascade,
  appointment_id  uuid references appointments(id),
  type            text not null
                  check (type in ('pain_checkin','session_reminder','revisit_prompt','medicine_reminder','custom')),
  scheduled_at    timestamptz not null,
  message         text not null,
  channel         text default 'whatsapp' check (channel in ('whatsapp','sms','email')),
  status          text default 'pending'
                  check (status in ('pending','sent','delivered','responded','failed','skipped')),
  pain_score      integer check (pain_score between 1 and 10),
  response_text   text,
  sent_at         timestamptz,
  responded_at    timestamptz,
  created_at      timestamptz default now()
);

-- ─── PAIN SCORES ───────────────────────────────────────────
create table pain_scores (
  id          uuid primary key default gen_random_uuid(),
  org_id      uuid not null references organizations(id) on delete cascade,
  patient_id  uuid not null references patients(id) on delete cascade,
  score       integer not null check (score between 1 and 10),
  recorded_at timestamptz default now(),
  source      text default 'manual' check (source in ('whatsapp','manual','form'))
);

-- ─── INVOICES ──────────────────────────────────────────────
create table invoices (
  id             uuid primary key default gen_random_uuid(),
  org_id         uuid not null references organizations(id) on delete cascade,
  patient_id     uuid not null references patients(id) on delete cascade,
  appointment_id uuid references appointments(id),
  invoice_no     text,
  amount         decimal(10,2) not null,
  currency       text default 'INR',
  status         text default 'pending'
                 check (status in ('pending','paid','partial','overdue','waived')),
  due_date       date,
  paid_at        timestamptz,
  payment_method text,
  notes          text,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

-- ─── INQUIRIES (WhatsApp intake) ────────────────────────────
create table inquiries (
  id          uuid primary key default gen_random_uuid(),
  org_id      uuid not null references organizations(id) on delete cascade,
  patient_id  uuid references patients(id),
  name        text,
  phone       text not null,
  message     text,
  channel     text default 'whatsapp',
  status      text default 'new'
              check (status in ('new','contacted','converted','lost')),
  converted_at timestamptz,
  created_at  timestamptz default now()
);

-- ─── AUDIT LOG ─────────────────────────────────────────────
create table audit_log (
  id            uuid primary key default gen_random_uuid(),
  org_id        uuid references organizations(id),
  user_id       uuid references profiles(id),
  action        text not null,
  resource_type text,
  resource_id   uuid,
  details       jsonb default '{}',
  ip_address    inet,
  created_at    timestamptz default now()
);

-- ═══ ROW LEVEL SECURITY ════════════════════════════════════
alter table organizations  enable row level security;
alter table profiles        enable row level security;
alter table patients        enable row level security;
alter table appointments    enable row level security;
alter table visit_notes     enable row level security;
alter table follow_ups      enable row level security;
alter table pain_scores     enable row level security;
alter table invoices        enable row level security;
alter table inquiries       enable row level security;
alter table audit_log       enable row level security;

-- Helper: get org_id for current user
create or replace function get_my_org_id()
returns uuid language sql stable as $$
  select org_id from profiles where id = auth.uid()
$$;

-- RLS Policies — all tables scoped to org
create policy "org_isolation" on organizations
  for all using (id = get_my_org_id());

create policy "org_isolation" on profiles
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on patients
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on appointments
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on visit_notes
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on follow_ups
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on pain_scores
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on invoices
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on inquiries
  for all using (org_id = get_my_org_id());

create policy "org_isolation" on audit_log
  for all using (org_id = get_my_org_id());

-- Indexes for performance
create index idx_patients_org on patients(org_id);
create index idx_patients_phone on patients(phone);
create index idx_appointments_org_date on appointments(org_id, scheduled_at);
create index idx_appointments_patient on appointments(patient_id);
create index idx_follow_ups_org_scheduled on follow_ups(org_id, scheduled_at);
create index idx_follow_ups_status on follow_ups(status);
create index idx_visit_notes_patient on visit_notes(patient_id);
create index idx_invoices_org_status on invoices(org_id, status);
create index idx_pain_scores_patient on pain_scores(patient_id, recorded_at);
create index idx_audit_log_org on audit_log(org_id, created_at desc);

-- Auto-update updated_at
create or replace function touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger trg_organizations_updated before update on organizations
  for each row execute function touch_updated_at();
create trigger trg_profiles_updated before update on profiles
  for each row execute function touch_updated_at();
create trigger trg_patients_updated before update on patients
  for each row execute function touch_updated_at();
create trigger trg_appointments_updated before update on appointments
  for each row execute function touch_updated_at();
create trigger trg_visit_notes_updated before update on visit_notes
  for each row execute function touch_updated_at();
create trigger trg_invoices_updated before update on invoices
  for each row execute function touch_updated_at();

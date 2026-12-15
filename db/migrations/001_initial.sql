create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(), email text not null unique, name text not null,
  phone_number text, phone_verified_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists devices (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id) on delete cascade,
  name text not null, platform text not null, device_type text not null, token_hash text,
  status text not null default 'offline', last_seen_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists agent_connections (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id) on delete cascade,
  device_id uuid references devices(id) on delete cascade, name text not null, provider text not null,
  device_name text not null, status text not null default 'offline', version text not null default '0.1.0',
  last_seen_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists agent_sessions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id) on delete cascade,
  connection_id uuid references agent_connections(id), external_id text unique, provider text not null,
  title text not null, project_name text not null, project_path text not null, branch text not null default 'main',
  status text not null, progress text not null default '', summary text not null default '',
  started_at timestamptz not null default now(), updated_at timestamptz not null default now(), completed_at timestamptz
);
create table if not exists agent_events (
  id uuid primary key default gen_random_uuid(), provider_event_id text not null unique, session_external_id text not null,
  event_type text not null, payload jsonb not null default '{}', occurred_at timestamptz not null, received_at timestamptz not null default now()
);
create table if not exists pending_interactions (
  id uuid primary key default gen_random_uuid(), session_id uuid not null references agent_sessions(id) on delete cascade,
  provider_interaction_id text unique, kind text not null, priority text not null, status text not null default 'pending',
  question text not null, context text not null default '', options jsonb, notification_channel text not null default 'in-app',
  created_at timestamptz not null default now(), expires_at timestamptz, answered_at timestamptz
);
create table if not exists interaction_responses (
  id uuid primary key default gen_random_uuid(), interaction_id uuid not null references pending_interactions(id) on delete cascade,
  response text not null, source text not null, delivery_status text not null default 'queued',
  delivered_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists voice_calls (
  id uuid primary key default gen_random_uuid(), interaction_id uuid not null references pending_interactions(id),
  provider_call_id text unique, phone text not null, status text not null, outcome text not null default '',
  duration_seconds integer not null default 0, started_at timestamptz not null default now(), ended_at timestamptz
);
create table if not exists notification_preferences (
  id uuid primary key default gen_random_uuid(), user_id uuid not null unique references users(id) on delete cascade,
  phone_number text not null default '', phone_verified boolean not null default false,
  quiet_hours_enabled boolean not null default false, quiet_hours_start time not null default '22:00',
  quiet_hours_end time not null default '07:00', timezone text not null default 'UTC',
  critical_channel text not null default 'phone', high_channel text not null default 'phone',
  medium_channel text not null default 'push', low_channel text not null default 'push'
);
create table if not exists webhook_events (
  id uuid primary key default gen_random_uuid(), provider text not null, provider_event_id text not null,
  event_type text not null, payload jsonb not null, processed_at timestamptz, created_at timestamptz not null default now(),
  unique(provider, provider_event_id)
);
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(), user_id uuid references users(id), action text not null,
  resource_type text not null, resource_id text, metadata jsonb not null default '{}', created_at timestamptz not null default now()
);
create index if not exists agent_sessions_user_status_idx on agent_sessions(user_id, status, updated_at desc);
create index if not exists pending_interactions_status_idx on pending_interactions(status, created_at desc);
create index if not exists interaction_responses_interaction_idx on interaction_responses(interaction_id, created_at desc);

alter table users enable row level security;
alter table devices enable row level security;
alter table agent_connections enable row level security;
alter table agent_sessions enable row level security;
alter table pending_interactions enable row level security;
alter table interaction_responses enable row level security;
alter table voice_calls enable row level security;
alter table notification_preferences enable row level security;

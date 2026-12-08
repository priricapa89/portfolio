-- Pricapa Capital core schema (PostgreSQL 15+, Supabase compatible).
-- Principles: observations keep every vintage; published research is append-only;
-- nothing publishes without a human approval; correctness is separate from profit.
begin;

create type claim_class as enum ('verified_fact','source_observation','estimate','model_assumption','interpretation','hypothesis');
create type access_tier as enum ('public','institutional');
create type scenario_kind as enum ('bull','base','bear');
create type statement_kind as enum ('hypothesis','supporting','contradicting','assumption','catalyst','invalidation','indicator','conclusion');
create type redistribution as enum ('permitted_with_notice','license_required','prohibited','unverified');
create type thesis_verdict as enum ('unresolved','supported','partly_supported','refuted');

create table data_providers (
  id text primary key,
  name text not null,
  terms_url text,
  redistribution redistribution not null default 'unverified',
  required_notice text,
  terms_checked_on date
);

create table instruments (
  id text primary key,
  label text not null,
  unit text not null,
  frequency text not null check (frequency in ('daily','weekly','monthly','quarterly','annual')),
  provider_id text references data_providers(id),
  external_series_id text,
  derived boolean not null default false
);

-- A revised figure is a new row with a later retrieved_at.
create table observations (
  instrument_id text not null references instruments(id),
  observed_on date not null,
  retrieved_at timestamptz not null default now(),
  value numeric not null,
  preliminary boolean not null default false,
  source_url text not null,
  primary key (instrument_id, observed_on, retrieved_at)
);

create table ingestion_runs (
  id bigint generated always as identity primary key,
  provider_id text not null references data_providers(id),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  ok boolean,
  rows_written integer,
  error text
);

create table sources (
  id text primary key,
  title text not null,
  publisher text not null,
  url text not null,
  kind text not null,
  published_on text,
  accessed_on date not null
);

create table sectors (id text primary key, name text not null unique);
create table companies (id bigint generated always as identity primary key, name text not null, ticker text, sec_cik text unique);

create table desks (id text primary key, name text not null);

create table research_reports (
  id bigint generated always as identity primary key,
  desk_id text not null references desks(id),
  slug text not null unique,
  tier access_tier not null default 'public',
  created_at timestamptz not null default now()
);

create table theses (
  id text primary key check (id ~ '^PC-[0-9]{3,}$'),
  desk_id text references desks(id),
  tier access_tier not null default 'public',
  created_at timestamptz not null default now()
);

create table thesis_revisions (
  id bigint generated always as identity primary key,
  thesis_id text not null references theses(id),
  revision_no integer not null check (revision_no > 0),
  title text not null,
  summary text not null,
  change_note text not null,
  author text not null,
  created_at timestamptz not null default now(),
  published_at timestamptz,
  unique (thesis_id, revision_no)
);

create table scenarios (
  id bigint generated always as identity primary key,
  revision_id bigint not null references thesis_revisions(id),
  kind scenario_kind not null,
  narrative text,
  unique (revision_id, kind),
  unique (id, revision_id)
);

create table statements (
  id bigint generated always as identity primary key,
  revision_id bigint not null references thesis_revisions(id),
  scenario_id bigint,
  kind statement_kind not null,
  claim claim_class not null,
  body text not null,
  foreign key (scenario_id, revision_id) references scenarios(id, revision_id)
);

create table statement_sources (
  statement_id bigint not null references statements(id),
  source_id text not null references sources(id),
  locator text,
  primary key (statement_id, source_id)
);

create table revision_sectors (revision_id bigint references thesis_revisions(id), sector_id text references sectors(id), primary key (revision_id, sector_id));
create table revision_companies (revision_id bigint references thesis_revisions(id), company_id bigint references companies(id), primary key (revision_id, company_id));

-- Human sign-off. `reviewer` is not verified yet: when accounts exist, tie it to an
-- authenticated person and never grant the agent database role insert on this table.
create table reviews (
  id bigint generated always as identity primary key,
  revision_id bigint not null references thesis_revisions(id),
  reviewer text not null,
  approved boolean not null,
  note text,
  decided_at timestamptz not null default now()
);

create table thesis_updates (
  id bigint generated always as identity primary key,
  thesis_id text not null references theses(id),
  body text not null,
  posted_at timestamptz not null default now()
);

create table thesis_assessments (
  id bigint generated always as identity primary key,
  thesis_id text not null references theses(id),
  verdict thesis_verdict not null,
  rationale text not null,
  assessed_at timestamptz not null default now()
);

-- Kept apart on purpose: a right thesis can lose money and a wrong one can make it.
create table trade_records (
  id bigint generated always as identity primary key,
  thesis_id text not null references theses(id),
  description text not null,
  opened_on date not null,
  closed_on date,
  return_pct numeric,
  note text
);

create table agent_runs (
  id bigint generated always as identity primary key,
  agent text not null,
  model text not null,
  revision_id bigint references thesis_revisions(id),
  input jsonb not null,
  output jsonb,
  critic_of bigint references agent_runs(id),
  created_at timestamptz not null default now()
);

create table profiles (id uuid primary key, tier access_tier not null default 'public', created_at timestamptz not null default now());
create table audit_log (id bigint generated always as identity primary key, actor text not null, action text not null, detail jsonb, at timestamptz not null default now());

-- Publishing needs an approval; published revisions never change.
create function guard_revision() returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    if new.published_at is not null then
      raise exception 'insert as a draft, then publish after review';
    end if;
    return new;
  end if;
  if old.published_at is not null then
    raise exception 'published revision % is immutable; add a new revision', old.id;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  if new.published_at is not null and not coalesce(
       (select approved from reviews where revision_id = new.id order by decided_at desc, id desc limit 1), false) then
    raise exception 'revision % has no human approval', new.id;
  end if;
  return new;
end $$;

create trigger thesis_revisions_guard before insert or update or delete on thesis_revisions
  for each row execute function guard_revision();

create function guard_revision_child() returns trigger language plpgsql as $$
declare ids bigint[] := '{}';
begin
  if tg_op <> 'INSERT' then ids := ids || old.revision_id; end if;
  if tg_op <> 'DELETE' then ids := ids || new.revision_id; end if;
  if exists (select 1 from thesis_revisions where id = any(ids) and published_at is not null) then
    raise exception 'cannot change content of a published revision';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;

create trigger scenarios_guard before insert or update or delete on scenarios for each row execute function guard_revision_child();
create trigger statements_guard before insert or update or delete on statements for each row execute function guard_revision_child();
create trigger revision_sectors_guard before insert or update or delete on revision_sectors for each row execute function guard_revision_child();
create trigger revision_companies_guard before insert or update or delete on revision_companies for each row execute function guard_revision_child();

create function guard_statement_source() returns trigger language plpgsql as $$
declare ids bigint[] := '{}';
begin
  if tg_op <> 'INSERT' then ids := ids || old.statement_id; end if;
  if tg_op <> 'DELETE' then ids := ids || new.statement_id; end if;
  if exists (select 1 from statements s join thesis_revisions r on r.id = s.revision_id
             where s.id = any(ids) and r.published_at is not null) then
    raise exception 'cannot change sources of a published revision';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;

create trigger statement_sources_guard before insert or update or delete on statement_sources for each row execute function guard_statement_source();

create function append_only() returns trigger language plpgsql as $$
begin
  raise exception '% is append-only', tg_table_name;
end $$;

create trigger observations_append_only before update or delete on observations for each row execute function append_only();
create trigger reviews_append_only before update or delete on reviews for each row execute function append_only();
create trigger updates_append_only before update or delete on thesis_updates for each row execute function append_only();
create trigger assessments_append_only before update or delete on thesis_assessments for each row execute function append_only();
create trigger audit_append_only before update or delete on audit_log for each row execute function append_only();

-- Deny-all for client roles until policies are written (Supabase). The server uses its own role.
do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

commit;

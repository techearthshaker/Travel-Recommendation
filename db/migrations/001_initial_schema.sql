-- 001: initial content schema (PRD section 5, "Core entities").
-- Plain PostgreSQL 15+, compatible with Supabase. Apply migrations in filename order.

-- Keeps updated_at current on every update.
create function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Countries, regions and cities. Sites belong to the most specific one.
create table destination (
  id           bigint generated always as identity primary key,
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name         text not null,
  kind         text not null check (kind in ('country', 'region', 'city')),
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  parent_id    bigint references destination (id) on delete restrict,
  intro_md     text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check ((kind = 'country') = (parent_id is null))
);
create index destination_parent_idx on destination (parent_id);
create trigger destination_updated_at before update on destination
  for each row execute function set_updated_at();

-- One row per heritage site. Its URL slug is permanent once published.
create table site (
  id             bigint generated always as identity primary key,
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name           text not null,
  alt_names      text[] not null default '{}',
  destination_id bigint not null references destination (id) on delete restrict,
  lat            numeric(8, 5) check (lat between -90 and 90),
  lng            numeric(8, 5) check (lng between -180 and 180),
  tradition      text check (tradition in (
                   'buddhist', 'hindu', 'christian', 'islamic', 'jewish', 'shinto', 'sikh',
                   'jain', 'taoist', 'confucian', 'indigenous', 'ancient', 'multi-faith')),
  site_type      text check (site_type in (
                   'temple', 'shrine', 'monastery', 'church', 'cathedral', 'mosque',
                   'synagogue', 'gurdwara', 'mausoleum', 'ruin', 'pilgrimage-route', 'sacred-natural-site')),
  unesco         boolean not null default false,
  summary        text,
  body_md        text,
  status         text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at   timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  check ((status = 'published') = (published_at is not null))
);
create index site_destination_idx on site (destination_id);
create index site_status_idx on site (status);
create trigger site_updated_at before update on site
  for each row execute function set_updated_at();

-- Every practical fact carries its own source and verification date (editorial guidelines).
create table site_fact (
  id          bigint generated always as identity primary key,
  site_id     bigint not null references site (id) on delete cascade,
  fact_type   text not null check (fact_type in (
                'hours', 'ticket_price', 'dress_code', 'photo_rule', 'closure', 'permit',
                'accessibility', 'best_time', 'time_needed', 'getting_there')),
  value       jsonb not null,
  source_url  text not null check (source_url ~ '^https://'),
  verified_at date not null check (verified_at <= current_date),
  verified_by text not null,
  confidence  text not null default 'high' check (confidence in ('high', 'medium', 'low')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
-- One current fact per type, except closures, which can be many.
create unique index site_fact_one_per_type on site_fact (site_id, fact_type)
  where fact_type <> 'closure';
create trigger site_fact_updated_at before update on site_fact
  for each row execute function set_updated_at();

-- Images we serve ourselves. Only our own or freely licensed images are allowed.
create table media (
  id             bigint generated always as identity primary key,
  site_id        bigint references site (id) on delete cascade,
  destination_id bigint references destination (id) on delete cascade,
  path           text not null unique check (path ~ '^images/[a-z0-9-]+\.(jpg|webp|avif|png)$'),
  alt_text       text not null check (length(alt_text) >= 10),
  author         text not null,
  license        text not null check (license ~ '^(CC0|Public domain|Own work|CC BY(-SA)? [0-9.]+)$'),
  license_url    text check (license_url ~ '^https?://'),
  source_url     text not null check (source_url ~ '^https://'),
  width          integer check (width > 0),
  height         integer check (height > 0),
  sort_order     integer not null default 0,
  created_at     timestamptz not null default now(),
  check (num_nonnulls(site_id, destination_id) = 1)
);
create index media_site_idx on media (site_id, sort_order);

-- Partner offers synced from affiliate feeds (Phase 1). Created now so links have a home.
create table partner_offer (
  id          bigint generated always as identity primary key,
  site_id     bigint not null references site (id) on delete cascade,
  partner     text not null check (partner ~ '^[a-z0-9-]+$'),
  offer_id    text not null,
  title       text not null,
  price_from  numeric(10, 2) check (price_from >= 0),
  currency    char(3) check (currency ~ '^[A-Z]{3}$'),
  rating      numeric(2, 1) check (rating between 0 and 5),
  deep_link   text not null check (deep_link ~ '^https://'),
  last_synced timestamptz not null,
  unique (partner, offer_id)
);
create index partner_offer_site_idx on partner_offer (site_id);

-- One row per outbound partner click, written by the link service.
create table click (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  session_id text,
  page       text not null,
  position   text,
  partner    text not null,
  offer_id   text,
  sub_id     text not null
);
create index click_created_idx on click (created_at);
create index click_partner_idx on click (partner, created_at);

-- Facts a site still needs before it can be published (fact-check checklist, "Required facts").
create view site_missing_facts as
select s.id as site_id, s.slug, required.fact_type
from site s
cross join (values ('hours'), ('ticket_price'), ('dress_code'), ('best_time'), ('time_needed'),
                   ('getting_there')) as required (fact_type)
where not exists (
  select 1 from site_fact f where f.site_id = s.id and f.fact_type = required.fact_type
);

-- Blocks publishing a site that is missing a required fact or classification.
create function check_site_publishable() returns trigger
language plpgsql as $$
declare
  missing text;
begin
  if new.status = 'published' then
    if new.tradition is null or new.site_type is null or new.summary is null then
      raise exception 'site % cannot be published: tradition, site_type and summary are required', new.slug;
    end if;
    select string_agg(fact_type, ', ' order by fact_type) into missing
      from site_missing_facts where site_id = new.id;
    if missing is not null then
      raise exception 'site % cannot be published: missing facts: %', new.slug, missing;
    end if;
  end if;
  return new;
end;
$$;
create trigger site_publishable before insert or update of status on site
  for each row execute function check_site_publishable();

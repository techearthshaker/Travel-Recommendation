-- Revenue reconciliation (PRD, affiliate requirement 3): partner reports are imported here and
-- matched to the click table by partner and sub-ID, to report EPC by page, partner and position.

-- One row per booking in a partner's commission report.
create table commission (
  id           bigint generated always as identity primary key,
  partner      text not null check (partner ~ '^[a-z0-9-]+$'),
  external_id  text not null,  -- the partner's own booking or transaction ID
  sub_id       text not null check (sub_id ~ '^[a-z0-9-]+_[a-z0-9-]+$'),
  -- The /go link service builds sub-IDs as <page>_<position>, and neither part contains "_".
  page         text generated always as (split_part(sub_id, '_', 1)) stored,
  position     text generated always as (split_part(sub_id, '_', 2)) stored,
  booked_at    date not null,
  amount       numeric(10, 2) not null check (amount >= 0),  -- in the partner's currency
  currency     char(3) not null check (currency ~ '^[A-Z]{3}$'),
  amount_usd   numeric(10, 2) not null check (amount_usd >= 0),  -- converted at import
  status       text not null default 'pending'
                 check (status in ('pending', 'approved', 'paid', 'cancelled')),
  imported_at  timestamptz not null default now(),
  unique (partner, external_id)
);
create index commission_sub_id_idx on commission (partner, sub_id);
create index commission_booked_idx on commission (booked_at);

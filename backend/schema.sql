-- AdGate — Neon (PostgreSQL) schema
-- Run this once against your Neon database after provisioning.

CREATE EXTENSION IF NOT EXISTS pgcrypto; -- for gen_random_uuid()

-- -----------------------------------------------------------------------
-- Restaurants
-- -----------------------------------------------------------------------
CREATE TABLE restaurants (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth0_user_id TEXT        NOT NULL UNIQUE,
    name          TEXT        NOT NULL,
    slug          TEXT        NOT NULL UNIQUE,
    email         TEXT        NOT NULL,
    phone         TEXT,
    logo_url      TEXT,
    address       TEXT        NOT NULL,
    city          TEXT        NOT NULL,
    state         TEXT        NOT NULL,
    zip           TEXT        NOT NULL,
    country       TEXT        NOT NULL DEFAULT 'US',
    cuisine_type  TEXT,
    status        TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','suspended')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    enabled_networks TEXT[]      NOT NULL DEFAULT ARRAY['adgate'],
    network_priority TEXT[]      NOT NULL DEFAULT ARRAY['adgate','google','meta','amazon']
);

CREATE TABLE qr_codes (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID        NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    label         TEXT        NOT NULL,
    code          TEXT        NOT NULL UNIQUE,
    status        TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------
-- Advertisers
-- -----------------------------------------------------------------------
CREATE TABLE advertisers (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth0_user_id TEXT        NOT NULL UNIQUE,
    company_name  TEXT        NOT NULL,
    contact_name  TEXT        NOT NULL,
    email         TEXT        NOT NULL,
    phone         TEXT,
    logo_url      TEXT,
    website       TEXT,
    status        TEXT        NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','suspended')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------
-- Wallets
-- -----------------------------------------------------------------------
CREATE TABLE wallets (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    advertiser_id UUID        NOT NULL UNIQUE REFERENCES advertisers(id) ON DELETE CASCADE,
    balance_cents BIGINT      NOT NULL DEFAULT 0 CHECK (balance_cents >= 0),
    currency      CHAR(3)     NOT NULL DEFAULT 'USD',
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE wallet_transactions (
    id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wallet_id                UUID        NOT NULL REFERENCES wallets(id),
    advertiser_id            UUID        NOT NULL REFERENCES advertisers(id),
    type                     TEXT        NOT NULL CHECK (type IN ('topup','spend','refund')),
    amount_cents             BIGINT      NOT NULL,
    description              TEXT        NOT NULL,
    stripe_payment_intent_id TEXT,
    created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------
-- Creatives
-- -----------------------------------------------------------------------
CREATE TABLE creatives (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    advertiser_id   UUID        NOT NULL REFERENCES advertisers(id) ON DELETE CASCADE,
    name            TEXT        NOT NULL,
    type            TEXT        NOT NULL CHECK (type IN ('image','video')),
    url             TEXT        NOT NULL,
    thumbnail_url   TEXT,
    width_px        INTEGER,
    height_px       INTEGER,
    duration_sec    NUMERIC(6,2),
    mime_type       TEXT        NOT NULL,
    file_size_bytes BIGINT      NOT NULL,
    status          TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','rejected')),
    rejection_reason TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------
-- Campaigns
-- -----------------------------------------------------------------------
CREATE TABLE campaigns (
    id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    advertiser_id             UUID        NOT NULL REFERENCES advertisers(id) ON DELETE CASCADE,
    creative_id               UUID        NOT NULL REFERENCES creatives(id),
    name                      TEXT        NOT NULL,
    status                    TEXT        NOT NULL DEFAULT 'draft'
                                  CHECK (status IN ('draft','active','paused','completed','cancelled')),
    budget_cents              BIGINT      NOT NULL CHECK (budget_cents > 0),
    spent_cents               BIGINT      NOT NULL DEFAULT 0,
    cost_per_impression_cents BIGINT      NOT NULL CHECK (cost_per_impression_cents > 0),
    targeting                 JSONB       NOT NULL DEFAULT '{}',
    start_date                DATE        NOT NULL,
    end_date                  DATE        NOT NULL,
    impression_count          BIGINT      NOT NULL DEFAULT 0,
    click_count               BIGINT      NOT NULL DEFAULT 0,
    created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT end_after_start CHECK (end_date >= start_date)
);

-- -----------------------------------------------------------------------
-- Impressions
-- -----------------------------------------------------------------------
CREATE TABLE impressions (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id   UUID        NOT NULL REFERENCES campaigns(id),
    creative_id   UUID        NOT NULL REFERENCES creatives(id),
    restaurant_id UUID        REFERENCES restaurants(id),
    qr_code_id    UUID        REFERENCES qr_codes(id),
    user_agent    TEXT,
    ip_hash       TEXT,
    timestamp     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Partition impressions by month for query performance at scale
-- (Add partitioning later when volume warrants it)

-- -----------------------------------------------------------------------
-- Indexes
-- -----------------------------------------------------------------------
CREATE INDEX idx_qr_codes_code          ON qr_codes(code);
CREATE INDEX idx_campaigns_status       ON campaigns(status);
CREATE INDEX idx_campaigns_advertiser   ON campaigns(advertiser_id);
CREATE INDEX idx_impressions_campaign   ON impressions(campaign_id);
CREATE INDEX idx_impressions_restaurant ON impressions(restaurant_id);
CREATE INDEX idx_impressions_timestamp  ON impressions(timestamp DESC);

-- -----------------------------------------------------------------------
-- Programmatic Impressions
-- -----------------------------------------------------------------------
CREATE TABLE programmatic_impressions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qr_code_id          UUID        NOT NULL REFERENCES qr_codes(id),
  restaurant_id       UUID        NOT NULL REFERENCES restaurants(id),
  network             TEXT        NOT NULL CHECK (network IN ('google','meta','amazon')),
  estimated_cpm_cents BIGINT      NOT NULL,
  revenue_cents       BIGINT,
  completed           BOOLEAN     NOT NULL DEFAULT false,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX prog_impressions_restaurant_created ON programmatic_impressions(restaurant_id, created_at);

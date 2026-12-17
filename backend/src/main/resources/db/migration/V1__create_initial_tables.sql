-- V1: Create initial PostgreSQL tables, constraints, foreign keys, and indexes for LocalCraft Templates

CREATE TABLE IF NOT EXISTS categories (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(120) NOT NULL,
    slug        VARCHAR(120) NOT NULL,
    description TEXT,
    image_url   VARCHAR(255),
    active      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_categories_name UNIQUE (name),
    CONSTRAINT uq_categories_slug UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories (slug);
CREATE INDEX IF NOT EXISTS idx_categories_active ON categories (active);

CREATE TABLE IF NOT EXISTS templates (
    id                  BIGSERIAL PRIMARY KEY,
    category_id         BIGINT NOT NULL,
    name                VARCHAR(160) NOT NULL,
    slug                VARCHAR(120) NOT NULL,
    description         TEXT,
    design_style        VARCHAR(120) NOT NULL,
    thumbnail_image_url VARCHAR(255),
    preview_image_url   VARCHAR(255),
    demo_url            VARCHAR(255),
    active              BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_templates_category FOREIGN KEY (category_id)
        REFERENCES categories (id) ON DELETE RESTRICT,
    CONSTRAINT uq_templates_slug UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS idx_templates_category_id ON templates (category_id);
CREATE INDEX IF NOT EXISTS idx_templates_slug ON templates (slug);
CREATE INDEX IF NOT EXISTS idx_templates_active ON templates (active);

CREATE TABLE IF NOT EXISTS appointments (
    id             BIGSERIAL PRIMARY KEY,
    patient_name   VARCHAR(120) NOT NULL,
    email          VARCHAR(160) NOT NULL,
    phone          VARCHAR(30) NOT NULL,
    service        VARCHAR(150) NOT NULL,
    preferred_date DATE NOT NULL,
    preferred_time VARCHAR(50) NOT NULL,
    message        TEXT,
    status         VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_appointments_preferred_date ON appointments (preferred_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments (status);

CREATE TABLE IF NOT EXISTS contact_messages (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(120) NOT NULL,
    email      VARCHAR(160) NOT NULL,
    phone      VARCHAR(30) NOT NULL,
    subject    VARCHAR(200) NOT NULL,
    message    TEXT NOT NULL,
    status     VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages (status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages (created_at DESC);

CREATE TABLE IF NOT EXISTS customization_requests (
    id                   BIGSERIAL PRIMARY KEY,
    customer_name        VARCHAR(120) NOT NULL,
    email                VARCHAR(160) NOT NULL,
    phone                VARCHAR(30) NOT NULL,
    business_name        VARCHAR(150) NOT NULL,
    business_category    VARCHAR(100) NOT NULL,
    selected_template_id BIGINT,
    requirements         TEXT NOT NULL,
    additional_message   TEXT,
    status               VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_customization_template FOREIGN KEY (selected_template_id)
        REFERENCES templates (id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_customization_requests_template_id ON customization_requests (selected_template_id);
CREATE INDEX IF NOT EXISTS idx_customization_requests_status ON customization_requests (status);

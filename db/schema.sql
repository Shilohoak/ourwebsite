-- Shiloh Oak site database (Neon project "Shilohoak").
-- Apply with: node --env-file=.env.local scripts/db-migrate.mjs

-- Blog posts. The source of truth for every post page and the blog listing cards.
CREATE TABLE IF NOT EXISTS posts (
  slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  image text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  image_position text NOT NULL DEFAULT 'center' CHECK (image_position IN ('center', 'top', 'bottom')),
  read_time text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
  published_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- First-party page views and clicks from public/site-track.js. No IPs, cookies or user IDs are stored.
CREATE TABLE IF NOT EXISTS events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  at timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL CHECK (type IN ('view', 'click')),
  path text NOT NULL,
  label text NOT NULL DEFAULT '',
  href text NOT NULL DEFAULT '',
  cta boolean NOT NULL DEFAULT false,
  device text NOT NULL DEFAULT '',
  referrer_host text NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS events_at_idx ON events (at);
CREATE INDEX IF NOT EXISTS events_path_at_idx ON events (path, at);

-- Brand kit values edited on /admin/assets/ (colors, social profiles). One JSON value per key.
CREATE TABLE IF NOT EXISTS brand_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Files uploaded on /admin/assets/. The bytes live in the Neon Object Storage bucket "assets"
-- under object_key; this row is the index.
CREATE TABLE IF NOT EXISTS assets (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  object_key text NOT NULL UNIQUE,
  name text NOT NULL,
  kind text NOT NULL DEFAULT 'other' CHECK (kind IN ('logo', 'favicon', 'image', 'document', 'other')),
  content_type text NOT NULL DEFAULT 'application/octet-stream',
  size_bytes bigint NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- People who can sign in to the admin at /member-dash/. Passwords are scrypt hashes (lib/password.ts).
-- Add or reset one with: node --env-file=.env.local scripts/create-admin.mjs
CREATE TABLE IF NOT EXISTS admin_users (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  name text NOT NULL DEFAULT '',
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz
);

-- Messages sent through the website's consultation and contact forms, shown on /admin/submissions/.
CREATE TABLE IF NOT EXISTS form_submissions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  emailed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- Which form it came from: 'contact', 'consultation' or ''.
ALTER TABLE form_submissions ADD COLUMN IF NOT EXISTS form text NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS form_submissions_created_idx ON form_submissions (created_at DESC);

-- Pages open on screen right now, for the "Live visitors" card. Rows are removed within minutes.
CREATE TABLE IF NOT EXISTS live_visitors (
  id text PRIMARY KEY,
  seen_at timestamptz NOT NULL DEFAULT now()
);

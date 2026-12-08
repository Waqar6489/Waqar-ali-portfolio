-- 0001_schema.sql : core tables for Waqar Ali portfolio CMS
create extension if not exists pgcrypto;

create type publish_status as enum ('draft', 'published');
create type message_status as enum ('unread', 'read', 'in_progress', 'responded', 'archived');
create type notify_status as enum ('pending', 'sent', 'failed');

create or replace function set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- Admin identity ----------
-- Allowlist: being authenticated is NOT enough; the user id must be here.
create table admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admin_profiles where user_id = auth.uid());
$$;

-- ---------- Site owner profile & settings ----------
create table profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default 'Waqar Ali',
  title text not null default 'Software Engineer | Full-Stack Web Developer',
  bio text,
  portrait_path text,
  public_email text,            -- set by owner; never hardcoded
  github_url text,
  linkedin_url text,
  available_for_work boolean not null default false,  -- only true if owner confirms
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket text not null,
  path text not null,
  alt_text text,
  mime_type text,
  size_bytes bigint,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (bucket, path)
);

-- ---------- Projects ----------
create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_description text not null,
  full_description jsonb,                -- Tiptap JSON
  category text not null,
  cover_image_path text,
  cover_image_alt text,
  project_url text,
  repository_url text,
  my_role text,
  details jsonb not null default '{}'::jsonb,  -- problem, objectives, features, challenges, lessons (structured)
  featured boolean not null default false,
  status publish_status not null default 'draft',
  display_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_listing_idx on projects (status, display_order);
create index projects_featured_idx on projects (featured) where featured;

create table project_gallery (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  image_path text not null,
  alt_text text not null,
  caption text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);
create index project_gallery_project_idx on project_gallery (project_id, display_order);

create table project_technologies (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  name text not null,
  display_order int not null default 0,
  unique (project_id, name)
);

-- ---------- Case studies ----------
create table case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  introduction text not null,
  industry text,
  category text,
  cover_image_path text,
  cover_image_alt text,
  challenge text,
  objective text,
  solution text,
  outcome text,                          -- verified outcomes only
  content jsonb,                         -- Tiptap JSON incl. custom blocks
  gallery jsonb not null default '[]'::jsonb,  -- [{path, alt, caption}]
  technologies text[] not null default '{}',
  project_id uuid references projects(id) on delete set null,
  status publish_status not null default 'draft',
  display_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index case_studies_listing_idx on case_studies (status, display_order);
create index case_studies_project_idx on case_studies (project_id);

-- ---------- Blog ----------
create table blog_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  created_at timestamptz not null default now()
);
create table blog_tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  created_at timestamptz not null default now()
);
create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_description text not null,
  content jsonb not null default '{}'::jsonb,  -- Tiptap JSON (sanitized on render)
  featured_image_path text,
  featured_image_alt text,
  category_id uuid references blog_categories(id) on delete set null,
  author text not null default 'Waqar Ali',
  reading_time_minutes int check (reading_time_minutes is null or reading_time_minutes > 0),
  published_at timestamptz,
  featured boolean not null default false,
  status publish_status not null default 'draft',
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status = 'draft' or published_at is not null)
);
create index blog_posts_listing_idx on blog_posts (status, published_at desc);
create index blog_posts_category_idx on blog_posts (category_id);
create table blog_post_tags (
  post_id uuid not null references blog_posts(id) on delete cascade,
  tag_id uuid not null references blog_tags(id) on delete cascade,
  primary key (post_id, tag_id)
);
create index blog_post_tags_tag_idx on blog_post_tags (tag_id);

-- ---------- Services & FAQs ----------
create table services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  icon text not null default 'code',     -- Lucide icon name
  details jsonb not null default '{}'::jsonb, -- problem, solution, technologies, process
  status publish_status not null default 'draft',
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table service_features (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references services(id) on delete cascade,
  text text not null,
  display_order int not null default 0
);
create index service_features_service_idx on service_features (service_id, display_order);

create table faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  service_id uuid references services(id) on delete cascade, -- null = global FAQ
  status publish_status not null default 'draft',
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index faqs_listing_idx on faqs (status, service_id, display_order);

-- ---------- Certificates & testimonials ----------
create table certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  file_path text,                        -- private bucket; served via signed URL
  file_mime text,
  issue_date date,
  credential_id text,
  verification_url text,
  description text,
  status publish_status not null default 'draft',
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index certificates_listing_idx on certificates (status, display_order);

create table testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  position text,
  company text,
  feedback text not null,
  client_image_path text,
  project_id uuid references projects(id) on delete set null,
  approved boolean not null default false,
  status publish_status not null default 'draft',
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index testimonials_listing_idx on testimonials (approved, status, display_order);

-- ---------- Contact ----------
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,        -- e.g. WA-20261202-7K3Q
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  company text check (company is null or char_length(company) <= 160),
  project_type text not null,
  budget_range text,
  message text not null check (char_length(message) between 10 and 5000),
  privacy_consent boolean not null check (privacy_consent),
  status message_status not null default 'unread',
  owner_notify notify_status not null default 'pending',
  visitor_notify notify_status not null default 'pending',
  notify_attempts int not null default 0,
  notify_error text,
  ip_hash text,                          -- salted hash, not raw IP
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index contact_messages_status_idx on contact_messages (status, created_at desc);
create index contact_messages_retry_idx on contact_messages (owner_notify) where owner_notify <> 'sent';

-- ---------- updated_at triggers ----------
do $$
declare t text;
begin
  foreach t in array array['profiles','site_settings','projects','case_studies','blog_posts',
    'services','faqs','certificates','testimonials','contact_messages']
  loop
    execute format('create trigger %I_updated before update on %I
                    for each row execute function set_updated_at()', t, t);
  end loop;
end $$;

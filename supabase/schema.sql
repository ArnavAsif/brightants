-- BrightAnts Supabase (PostgreSQL) Schema
-- Run this in your Supabase project's SQL Editor.

create extension if not exists pgcrypto;

-- Auto-update updated_at timestamp on row updates
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password text not null,
  name text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  status text not null default 'new',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null,
  cover_image text,
  category text not null default 'Insights',
  published boolean not null default false,
  seo_title text,
  seo_desc text,
  author text not null default 'BrightAnts Team',
  read_time integer not null default 5,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.page_contents (
  id uuid primary key default gen_random_uuid(),
  page text not null,
  section text not null,
  key text not null,
  value text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (page, section, key)
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client text not null,
  category text not null,
  description text not null,
  challenge text,
  solution text,
  tags jsonb not null default '[]'::jsonb,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  link text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);
create index if not exists idx_inquiries_status on public.inquiries (status);
create index if not exists idx_blog_posts_published on public.blog_posts (published, published_at desc);
create index if not exists idx_page_contents_page on public.page_contents (page);
create index if not exists idx_portfolio_items_published on public.portfolio_items (published, featured, sort_order asc);

-- Triggers for updated_at
drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at before update on public.users
for each row execute function public.set_updated_at();

drop trigger if exists trg_inquiries_updated_at on public.inquiries;
create trigger trg_inquiries_updated_at before update on public.inquiries
for each row execute function public.set_updated_at();

drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at before update on public.blog_posts
for each row execute function public.set_updated_at();

drop trigger if exists trg_page_contents_updated_at on public.page_contents;
create trigger trg_page_contents_updated_at before update on public.page_contents
for each row execute function public.set_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();

drop trigger if exists trg_portfolio_items_updated_at on public.portfolio_items;
create trigger trg_portfolio_items_updated_at before update on public.portfolio_items
for each row execute function public.set_updated_at();

-- Row Level Security (server uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS)
alter table public.users enable row level security;
alter table public.inquiries enable row level security;
alter table public.blog_posts enable row level security;
alter table public.page_contents enable row level security;
alter table public.site_settings enable row level security;
alter table public.portfolio_items enable row level security;

-- Public read access for published content & public site config
drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (published = true);

drop policy if exists "Public can read published portfolio items" on public.portfolio_items;
create policy "Public can read published portfolio items"
  on public.portfolio_items for select
  using (published = true);

drop policy if exists "Public can read page contents" on public.page_contents;
create policy "Public can read page contents"
  on public.page_contents for select
  using (true);

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

-- Public storage bucket for admin image uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'uploads',
  'uploads',
  true,
  10485760,
  array['image/webp', 'image/gif', 'image/jpeg', 'image/png']
)
on conflict (id) do nothing;

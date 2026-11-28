-- ==============================================================================
-- KUNAL PORTFOLIO - SUPABASE DATABASE & STORAGE SCHEMA
-- Run this script in your Supabase SQL Editor (Dashboard -> SQL Editor)
-- ==============================================================================

-- 1. Create Profile Table (Single-row configuration)
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  full_name text not null default 'Kunal',
  headline text not null default 'C1 Java Backend Engineer @ TCS',
  bio text default 'Backend-focused software engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise distributed systems.',
  linkedin_url text not null default 'https://www.linkedin.com/in/iamkunal1001/',
  avatar_url text,
  updated_at timestamptz default now()
);

-- Insert default profile row if not present
insert into public.profile (id, full_name, headline, bio, linkedin_url, avatar_url)
values (
  1,
  'Kunal',
  'C1 Java Backend Engineer @ TCS',
  'Backend-focused software engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise distributed systems.',
  'https://www.linkedin.com/in/iamkunal1001/',
  null
)
on conflict (id) do nothing;

-- 2. Create Projects Table (Starts completely empty)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  short_description text not null,
  tech_stack text[] not null default '{}',
  github_url text,
  live_url text,
  cover_image_url text,
  featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Create index on projects ordering
create index if not exists idx_projects_order on public.projects (featured desc, display_order asc, created_at desc);

-- 3. Set up Storage Bucket for Avatars and Project Media
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

-- 4. Enable Row Level Security (RLS)
alter table public.profile enable row level security;
alter table public.projects enable row level security;

-- 5. RLS Policies for Profile
drop policy if exists "Allow public read on profile" on public.profile;
create policy "Allow public read on profile"
  on public.profile
  for select
  using (true);

drop policy if exists "Allow authenticated update on profile" on public.profile;
create policy "Allow authenticated update on profile"
  on public.profile
  for update
  using (auth.role() = 'authenticated');

drop policy if exists "Allow authenticated insert on profile" on public.profile;
create policy "Allow authenticated insert on profile"
  on public.profile
  for insert
  with check (auth.role() = 'authenticated');

-- 6. RLS Policies for Projects
drop policy if exists "Allow public read on projects" on public.projects;
create policy "Allow public read on projects"
  on public.projects
  for select
  using (true);

drop policy if exists "Allow authenticated insert on projects" on public.projects;
create policy "Allow authenticated insert on projects"
  on public.projects
  for insert
  with check (auth.role() = 'authenticated');

drop policy if exists "Allow authenticated update on projects" on public.projects;
create policy "Allow authenticated update on projects"
  on public.projects
  for update
  using (auth.role() = 'authenticated');

drop policy if exists "Allow authenticated delete on projects" on public.projects;
create policy "Allow authenticated delete on projects"
  on public.projects
  for delete
  using (auth.role() = 'authenticated');

-- 7. RLS Policies for Storage (portfolio-media bucket)
drop policy if exists "Allow public read on portfolio-media" on storage.objects;
create policy "Allow public read on portfolio-media"
  on storage.objects
  for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "Allow authenticated insert on portfolio-media" on storage.objects;
create policy "Allow authenticated insert on portfolio-media"
  on storage.objects
  for insert
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

drop policy if exists "Allow authenticated update on portfolio-media" on storage.objects;
create policy "Allow authenticated update on portfolio-media"
  on storage.objects
  for update
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

drop policy if exists "Allow authenticated delete on portfolio-media" on storage.objects;
create policy "Allow authenticated delete on portfolio-media"
  on storage.objects
  for delete
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

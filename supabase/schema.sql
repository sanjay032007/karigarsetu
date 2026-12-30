-- KarigarSetu — Production-ready Supabase / PostgreSQL + PostGIS Schema
-- Run in Supabase SQL Editor when connecting live backend.

create extension if not exists postgis;
create extension if not exists pgcrypto;

-- 1. Common profiles & roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('customer', 'artisan', 'admin')) default 'customer',
  full_name text not null,
  email text not null unique,
  mobile text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi')),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Craft categories (ODOP & heritage crafts)
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_hi text not null,
  origin_district text not null,
  description_en text not null,
  description_hi text not null,
  gi_tagged boolean not null default false,
  image_url text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Artisan profiles (never expose private residential addresses publicly)
create table if not exists public.artisan_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  business_name text not null,
  craft_category_id uuid references public.categories(id),
  district text not null,
  city_or_village text not null,
  pin_code text not null,
  state text not null default 'Uttar Pradesh',
  location geography(Point, 4326),
  experience_years integer,
  cooperative_name text,
  craft_story text,
  public_whatsapp_opt_in boolean not null default false,
  public_whatsapp_number text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'approved', 'rejected', 'more_info_requested')),
  verification_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists artisan_location_gix on public.artisan_profiles using gist (location);

-- 4. Customer profiles
create table if not exists public.customer_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  preferred_district text,
  preferred_pin_code text,
  preferred_location geography(Point, 4326),
  created_at timestamptz not null default now()
);

-- 5. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  passport_code text not null unique,
  artisan_id uuid not null references public.artisan_profiles(id) on delete cascade,
  category_id uuid not null references public.categories(id),
  title_en text not null,
  title_hi text,
  description_en text not null,
  description_hi text,
  price_inr numeric(10, 2) not null check (price_inr >= 0),
  stock_qty integer not null default 1 check (stock_qty >= 0),
  variants jsonb default '[]'::jsonb,
  dimensions_or_size text,
  materials text not null,
  manufacturing_method text not null,
  craft_declaration text not null default 'handcrafted'
    check (craft_declaration in ('handcrafted', 'machine_assisted')),
  origin_district text not null,
  origin_state text not null default 'Uttar Pradesh',
  status text not null default 'pending_review'
    check (status in ('draft', 'pending_review', 'published', 'rejected', 'paused', 'sold_out')),
  provenance_tier text not null default 'artisan_declared'
    check (provenance_tier in ('artisan_declared', 'evidence_supplied', 'platform_verified')),
  admin_note text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Product images
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order integer not null default 0
);

-- 7. Product provenance records
create table if not exists public.product_provenance (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null unique references public.products(id) on delete cascade,
  days_to_craft integer,
  batch_identifier text,
  production_notes text,
  supporting_doc_urls text[] default '{}',
  production_image_urls text[] default '{}',
  verified_by uuid references public.profiles(id),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

-- 8. Product QR Codes (one active QR passport per listing in MVP)
create table if not exists public.product_qr_codes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null unique references public.products(id) on delete cascade,
  passport_code text not null unique,
  public_url text not null,
  scan_count integer not null default 0,
  is_active boolean not null default true,
  issued_at timestamptz not null default now()
);

-- 9. Artisan verifications
create table if not exists public.artisan_verifications (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid not null references public.artisan_profiles(id) on delete cascade,
  reviewer_id uuid references public.profiles(id),
  decision text not null check (decision in ('approved', 'rejected', 'more_info_requested')),
  reason text,
  reviewed_at timestamptz not null default now()
);

-- 10. Product reviews
create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now()
);

-- 11. Wishlists
create table if not exists public.wishlists (
  customer_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (customer_id, product_id)
);

-- 12. Direct enquiries & messages
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  artisan_id uuid not null references public.artisan_profiles(id) on delete cascade,
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_city text,
  status text not null default 'open' check (status in ('open', 'replied', 'closed')),
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 14. Admin audit logs
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.profiles(id),
  action text not null,
  target_type text not null,
  target_id text not null,
  note text,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.artisan_profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_qr_codes enable row level security;
alter table public.enquiries enable row level security;
alter table public.wishlists enable row level security;
alter table public.admin_audit_logs enable row level security;

-- Public read access for published products & QR passports
create policy "Public can view published products" on public.products
  for select using (status = 'published');

create policy "Public can view active QR passports" on public.product_qr_codes
  for select using (is_active = true);

create policy "Artisans can manage own products" on public.products
  for all using (
    artisan_id in (select id from public.artisan_profiles where profile_id = auth.uid())
  );

create policy "Customers manage own wishlist" on public.wishlists
  for all using (customer_id = auth.uid());

-- Helper RPC for PostGIS nearby product search
create or replace function public.find_nearby_products(
  user_lat double precision,
  user_lng double precision,
  max_km double precision default 150
)
returns table (
  product_id uuid,
  distance_km double precision
) language sql stable as $$
  select
    p.id as product_id,
    round((st_distance(a.location, st_setsrid(st_makepoint(user_lng, user_lat), 4326)::geography) / 1000.0)::numeric, 1)::double precision as distance_km
  from public.products p
  join public.artisan_profiles a on a.id = p.artisan_id
  where p.status = 'published'
    and a.location is not null
    and st_dwithin(a.location, st_setsrid(st_makepoint(user_lng, user_lat), 4326)::geography, max_km * 1000)
  order by distance_km asc;
$$;

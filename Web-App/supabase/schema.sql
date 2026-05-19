-- ============================================================
--  PhoolAura — Supabase PostgreSQL Schema
--  Paste this entire file into: Supabase Dashboard → SQL Editor → Run
-- ============================================================

-- ─── 1. PROFILES (extends auth.users) ─────────────────────────────────────
-- Supabase manages its own auth.users table.
-- We create a public.profiles table for extra fields (name, role, avatar, phone).

create table if not exists public.profiles (
  id       uuid primary key references auth.users on delete cascade,
  name     text,
  phone    text unique,
  avatar   text,
  role     text not null default 'user',
  created_at timestamptz default now()
);

-- ─── 2. PRODUCTS ──────────────────────────────────────────────────────────
create table if not exists public.products (
  id          bigserial primary key,
  name        text not null,
  tag         text not null default '',
  price       numeric not null,
  badge       text default '',
  badge_class text default 'badge-g',
  cat         text not null,
  ph          text not null default 'ph1',
  "desc"      text,
  shades      jsonb not null default '[]',
  sizes       jsonb not null default '[]',
  stock       integer not null default 100,
  active      boolean not null default true,
  created_at  timestamptz default now(),
  image_url   text,
  images      jsonb not null default '[]',
  fabric_info text,
  care_info   text,
  subcategory text,
  styles      text[] not null default '{}',
  color       text
);

-- ─── 3. CATEGORIES ────────────────────────────────────────────────────────
create table if not exists public.categories (
  id           bigserial primary key,
  key          text unique not null,
  label        text not null,
  description  text,
  image_url    text,
  ph           text not null default 'ph1',
  sort_order   integer not null default 0,
  active       boolean not null default true,
  created_at   timestamptz default now(),
  filter_field text not null default 'cat',  -- 'cat' | 'subcategory' | 'style'
  filter_value text
);

-- ─── 4. ORDERS ────────────────────────────────────────────────────────────
create table if not exists public.orders (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users not null,
  status     text not null default 'pending',
  total      numeric not null,
  address    jsonb,
  created_at timestamptz default now()
);

-- ─── 5. ORDER ITEMS ───────────────────────────────────────────────────────
create table if not exists public.order_items (
  id         bigserial primary key,
  order_id   uuid references public.orders on delete cascade not null,
  product_id bigint not null,
  name       text not null,
  price      numeric not null,
  qty        integer not null,
  shade      text,
  size       text
);

-- ============================================================
--  ROW LEVEL SECURITY (RLS)
--  Since our Express server uses the SERVICE ROLE key (which
--  bypasses RLS), these policies protect against any direct
--  client-side API access.
-- ============================================================

alter table public.profiles    enable row level security;
alter table public.products    enable row level security;
alter table public.categories  enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

-- Profiles: each user can only read/update their own row
create policy "profiles: own row read"
  on public.profiles for select using (auth.uid() = id);

create policy "profiles: own row update"
  on public.profiles for update using (auth.uid() = id);

-- Products: anyone (including unauthenticated) can read active products
create policy "products: public read active"
  on public.products for select using (active = true);

-- Categories: anyone can read active categories
create policy "categories: public read active"
  on public.categories for select using (active = true);

-- Orders: users can create + read their own orders
create policy "orders: own read"
  on public.orders for select using (auth.uid() = user_id);

create policy "orders: own insert"
  on public.orders for insert with check (auth.uid() = user_id);

-- Order items: accessible if the parent order belongs to the user
create policy "order_items: own read"
  on public.order_items for select
  using (
    order_id in (
      select id from public.orders where user_id = auth.uid()
    )
  );

create policy "order_items: own insert"
  on public.order_items for insert
  with check (
    order_id in (
      select id from public.orders where user_id = auth.uid()
    )
  );

-- ============================================================
--  TRIGGER: auto-create profile row when a user registers
--  This fires for email/password, Google OAuth, and phone OTP.
-- ============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, avatar, role)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'name',
      new.raw_user_meta_data->>'full_name',
      split_part(new.email, '@', 1),
      'User'
    ),
    new.raw_user_meta_data->>'avatar_url',
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Drop and recreate trigger cleanly
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
--  SEED — 12 default categories
--  Run this block to pre-populate categories.
--  (Products are managed via the Admin Panel.)
-- ============================================================

insert into public.categories (key, label, description, ph, sort_order, filter_field, filter_value)
values
  ('new-arrivals',  'New Arrivals',  'Fresh drops from our artisans',         'ph7', 1,  'cat',        'new-arrivals'),
  ('kurtis',        'Kurtis',        'Elegant kurtis for every occasion',      'ph3', 2,  'cat',        'kurta-sets'),
  ('sarees',        'Sarees',        'Handwoven & hand-printed sarees',        'ph1', 3,  'cat',        'sarees'),
  ('kurta-sets',    'Kurta Sets',    'Curated co-ord & kurta sets',           'ph8', 4,  'cat',        'kurta-sets'),
  ('heritage-edit', 'Heritage Edit', 'Heirloom-inspired silhouettes',          'ph4', 5,  'cat',        'heritage-edit'),
  ('accessories',   'Accessories',   'Potlis, dupattas & jewellery',           'ph6', 6,  'cat',        'accessories'),
  ('modern-cuts',   'Modern Cuts',   'Contemporary silhouettes & fusion wear', 'ph2', 7,  'subcategory','modern-cut'),
  ('classic-cuts',  'Classic Cuts',  'Timeless everyday silhouettes',          'ph1', 8,  'subcategory','classic-cut'),
  ('anarkali',      'Anarkali',      'Floor-length Anarkali sets',             'ph5', 9,  'subcategory','anarkali'),
  ('block-printed', 'Block Printed', 'Hand-crafted block print art',           'ph5', 10, 'style',      'block-print'),
  ('embroidery',    'Embroidery',    'Heritage embroidered masterpieces',      'ph4', 11, 'style',      'embroidery'),
  ('festive',       'Festive Wear',  'Occasion & celebration pieces',          'ph3', 12, 'style',      'festive')
on conflict (key) do nothing;

-- ============================================================
--  STORAGE BUCKET
--  Run separately if you prefer the Dashboard UI, OR run here.
--  This creates a PUBLIC bucket called "product-images".
-- ============================================================

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Allow authenticated admins to upload (service role bypasses this anyway)
create policy "product-images: admin upload"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

create policy "product-images: public read"
  on storage.objects for select
  using (bucket_id = 'product-images');

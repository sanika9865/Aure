create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10, 2) not null check (price >= 0),
  image_url text,
  category text,
  tag text,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.cart_items (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null default 1 check (quantity between 1 and 99),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.cart_items enable row level security;

drop policy if exists "Products are public" on public.products;
drop policy if exists "Users can read their profile" on public.profiles;
drop policy if exists "Users can update their profile" on public.profiles;
drop policy if exists "Users can read their cart" on public.cart_items;
drop policy if exists "Users can add to their cart" on public.cart_items;
drop policy if exists "Users can update their cart" on public.cart_items;
drop policy if exists "Users can remove from their cart" on public.cart_items;

create policy "Products are public"
on public.products for select
using (true);

create policy "Users can read their profile"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

create policy "Users can update their profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Users can read their cart"
on public.cart_items for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can add to their cart"
on public.cart_items for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their cart"
on public.cart_items for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can remove from their cart"
on public.cart_items for delete
to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

grant select on public.products to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.cart_items to authenticated;
grant usage, select on sequence public.cart_items_id_seq to authenticated;

insert into public.products
  (id, name, description, price, image_url, category, tag, stock)
values
  (
    '11111111-1111-4111-8111-111111111111',
    'Arc Tote',
    'Sculpted everyday carry.',
    12499,
    'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85',
    'Carry',
    'New',
    24
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'Linen Set',
    'Relaxed natural layers.',
    7799,
    'https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?auto=format&fit=crop&w=900&q=85',
    'Wear',
    'Soft',
    18
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    'Rim Glasses',
    'Lightweight architectural frames.',
    6499,
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    'Wear',
    'Best',
    32
  ),
  (
    '44444444-4444-4444-8444-444444444444',
    'Ceramic Duo',
    'Hand-finished tableware.',
    5499,
    'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=900&q=85',
    'Live',
    'Calm',
    15
  )
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  price = excluded.price,
  image_url = excluded.image_url,
  category = excluded.category,
  tag = excluded.tag,
  stock = excluded.stock;

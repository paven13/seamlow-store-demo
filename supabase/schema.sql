-- Paste into the Supabase SQL editor and run once.
create table products (
  slug text primary key,
  name text not null,
  fit text not null,
  price int not null check (price > 0),
  img text not null,
  alt text not null,
  position int not null
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  razorpay_order_id text unique not null,
  payment_id text,
  status text not null default 'created',
  amount int not null,
  items jsonb not null,
  customer jsonb not null,
  created_at timestamptz not null default now()
);

-- Row level security with no rules: only our server's secret key can read or write.
alter table products enable row level security;
alter table orders enable row level security;

insert into products (slug, name, fit, price, img, alt, position) values
  ('canal-bootcut', 'Canal bootcut jeans', 'bootcut', 1899, '1725025214750-5d7bb6a3d44f', '1725025214750-5d7bb6a3d44f', 0),
  ('pale-bootcut', 'Pale wash bootcut jeans', 'bootcut', 1999, '1753161923598-4fdc78cfdcba', '1753161923598-4fdc78cfdcba', 1),
  ('flare-street', 'Wide flare jeans', 'bootcut', 2199, '1682045060389-06026da6ecd7', '1682045060389-06026da6ecd7', 2),
  ('teal-baggy', 'Teal wash baggy jeans', 'baggy', 2299, '1774413511100-54f34b2912e5', '1774128089567-eeb0f6dbe3c4', 3),
  ('stitch-baggy', 'Contrast stitch baggy jeans', 'baggy', 2499, '1697677791984-5bb30a8a6a25', '1697677913862-ba6af4f2f024', 4),
  ('stone-baggy', 'Stone wash baggy jeans', 'baggy', 2199, '1739358930012-48f9e65cbc1a', '1739358930012-48f9e65cbc1a', 5),
  ('mid-straight', 'Mid blue straight jeans', 'straight', 1699, '1626596662792-12cdc7ecce71', '1626596662792-12cdc7ecce71', 6),
  ('light-straight', 'Light blue straight jeans', 'straight', 1699, '1687276154629-d4acac547d55', '1687276154629-d4acac547d55', 7),
  ('taupe-straight', 'Taupe straight trousers', 'straight', 1799, '1678274342617-09c13eefab9f', '1678274342617-09c13eefab9f', 8),
  ('black-pleat', 'Black pleated Korean trousers', 'korean', 1999, '1715624133436-d3d449d126ea', '1715624133436-d3d449d126ea', 9),
  ('wide-black', 'Wide black Korean trousers', 'korean', 2099, '1797339525138-2797c67c0966', '1797339525132-bddecc9f8cf3', 10),
  ('brown-drape', 'Brown drape Korean trousers', 'korean', 2199, '1793060519957-8bb5cbb6e412', '1793060519957-8bb5cbb6e412', 11);

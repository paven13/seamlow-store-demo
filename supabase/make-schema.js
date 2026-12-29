// node supabase/make-schema.js  ->  rewrites schema.sql from the sample products
import { writeFileSync } from 'node:fs';
import { PRODUCTS } from '../lib/products.js';

const q = (s) => `'${s.replaceAll("'", "''")}'`;
const rows = PRODUCTS.map((p, i) => `  (${q(p.slug)}, ${q(p.name)}, ${q(p.fit)}, ${p.price}, ${q(p.img)}, ${q(p.alt)}, ${i})`);

writeFileSync(new URL('./schema.sql', import.meta.url), `-- Paste into the Supabase SQL editor and run once.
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
${rows.join(',\n')};
`);

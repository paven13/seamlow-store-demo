import { SIZES } from './products.js';

const find = (products, slug) => products.find((p) => p.slug === slug);

// The bag comes from the visitor's browser, so drop anything unknown.
export const clean = (items, products) =>
  (Array.isArray(items) ? items : []).filter(
    (i) => i && find(products, i.slug) && SIZES.includes(i.size) && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 10,
  );

export const add = (items, slug, size) => {
  const hit = items.find((i) => i.slug === slug && i.size === size);
  if (!hit) return [...items, { slug, size, qty: 1 }];
  return items.map((i) => (i === hit ? { ...i, qty: Math.min(10, i.qty + 1) } : i));
};

export const total = (items, products) => items.reduce((sum, i) => sum + find(products, i.slug).price * i.qty, 0);

import { createHmac, timingSafeEqual } from 'node:crypto';
import { clean, total } from './bag.js';

// Razorpay signs its messages with a secret only it and our server know.
export function validSignature(text, signature, secret) {
  if (typeof signature !== 'string' || !secret) return false;
  const expected = Buffer.from(createHmac('sha256', secret).update(text).digest('hex'));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

const RULES = {
  name: [/^.{2,80}$/, 'Write your full name.'],
  phone: [/^[6-9]\d{9}$/, 'Write a 10 digit mobile number.'],
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Write your email address.'],
  address: [/^.{8,200}$/, 'Write your house, street and area.'],
  city: [/^.{2,60}$/, 'Write your city.'],
  pincode: [/^[1-9]\d{5}$/, 'Write a 6 digit PIN code.'],
};

// The server works out the price itself. Any price sent by the browser is ignored.
export function priceOrder(body, products) {
  const sent = Array.isArray(body?.items) ? body.items : [];
  const items = clean(sent, products);
  if (!items.length || items.length !== sent.length || items.length > 20) {
    return { error: 'Your cart has changed. Reload the page and check it.' };
  }
  const customer = {};
  for (const [field, [rule, message]] of Object.entries(RULES)) {
    const value = String(body.customer?.[field] ?? '').trim();
    if (!rule.test(value)) return { error: message, field };
    customer[field] = value;
  }
  return {
    customer,
    amount: total(items, products) * 100, // Razorpay counts in paise
    items: items.map(({ slug, size, qty }) => ({ slug, size, qty, price: products.find((p) => p.slug === slug).price })),
  };
}

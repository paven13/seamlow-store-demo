// Server only. Never import this from a 'use client' file: it reads the secret key.
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS } from './products.js';

export const db = () =>
  process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY
    ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } })
    : null;

// Without a database the site still runs on the sample products.
export async function getProducts() {
  const client = db();
  if (!client) return PRODUCTS;
  const { data, error } = await client.from('products').select('slug,name,fit,price,img,alt').order('position');
  if (error) throw new Error(`Could not load products: ${error.message}`);
  return data;
}

export async function markPaid(orderId, paymentId) {
  const { data, error } = await db()
    .from('orders')
    .update({ status: 'paid', payment_id: paymentId })
    .eq('razorpay_order_id', orderId)
    .select('id');
  if (error) throw new Error(error.message);
  return data.length > 0;
}

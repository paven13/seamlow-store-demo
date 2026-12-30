import { db, getProducts } from '../../../lib/store.js';
import { priceOrder } from '../../../lib/payment.js';

const fail = (error, status, field) => Response.json({ error, field }, { status });

export async function POST(request) {
  const { RAZORPAY_KEY_ID: keyId, RAZORPAY_KEY_SECRET: secret } = process.env;
  const client = db();
  // A test-key demo may run without a database; real money never does.
  if (!keyId || !secret || (!client && !keyId.startsWith('rzp_test_'))) return fail('Payments are not set up yet.', 503);

  const body = await request.json().catch(() => null);
  const order = priceOrder(body, await getProducts());
  if (order.error) return fail(order.error, 400, order.field);

  const reply = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + Buffer.from(`${keyId}:${secret}`).toString('base64'),
    },
    body: JSON.stringify({ amount: order.amount, currency: 'INR' }),
  });
  if (!reply.ok) return fail('Could not start the payment. Try again.', 502);
  const { id } = await reply.json();

  const { error } = !client ? {} : await client.from('orders').insert({
    razorpay_order_id: id, items: order.items, customer: order.customer, amount: order.amount,
  });
  if (error) return fail('Could not save your order. You have not been charged.', 500);

  return Response.json({ orderId: id, amount: order.amount, keyId });
}

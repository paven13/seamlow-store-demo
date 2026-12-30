// Runs the three API routes against a pretend Razorpay and database.
import assert from 'node:assert';
import { createHmac } from 'node:crypto';
import { PRODUCTS } from './products.js';
import { POST as createOrder } from '../app/api/order/route.js';
import { POST as verify } from '../app/api/verify/route.js';
import { POST as webhook } from '../app/api/webhook/route.js';

const writes = [];
globalThis.fetch = async (url, init = {}) => {
  const u = String(url);
  if (u.includes('razorpay.com')) return Response.json({ id: 'order_1' });
  if (u.includes('/products')) return Response.json(PRODUCTS);
  writes.push({ method: init.method, body: JSON.parse(init.body) });
  return Response.json([{ id: 'row' }]);
};
const sign = (text, secret) => createHmac('sha256', secret).update(text).digest('hex');
const req = (body, headers) => new Request('http://x', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body), headers });

const customer = { name: 'Test Buyer', phone: '9000000000', email: 'a@b.example', address: '1 Test Street', city: 'Pune', pincode: '411001' };
const items = [{ slug: 'canal-bootcut', size: 32, qty: 2, price: 1 }];

assert.equal((await createOrder(req({ items, customer }))).status, 503); // no keys yet

Object.assign(process.env, {
  RAZORPAY_KEY_ID: 'rzp_test_fake', RAZORPAY_KEY_SECRET: 'fake-secret', RAZORPAY_WEBHOOK_SECRET: 'fake-hook',
  SUPABASE_URL: 'http://db.test', SUPABASE_SECRET_KEY: 'fake-db',
});
assert.equal((await createOrder(req('not json'))).status, 400);
assert.equal((await createOrder(req({ items, customer: { ...customer, phone: '12' } }))).status, 400);
assert.equal((await createOrder(req({ items: [{ slug: 'nope', size: 32, qty: 1 }], customer }))).status, 400);
assert.equal(writes.length, 0);

const made = await (await createOrder(req({ items, customer }))).json();
assert.equal(made.amount, 379800); // server price, not the 1 sent by the browser
assert.equal(writes.at(-1).body.items[0].price, 1899);

const paid = { razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1' };
assert.equal((await verify(req({ ...paid, razorpay_signature: 'forged' }))).status, 400);
assert.equal((await verify(req({ ...paid, razorpay_signature: sign('order_1|pay_1', 'fake-secret') }))).status, 200);
assert.equal(writes.at(-1).body.status, 'paid');

const event = JSON.stringify({ event: 'order.paid', payload: { order: { entity: { id: 'order_1' } }, payment: { entity: { id: 'pay_1' } } } });
assert.equal((await webhook(req(event, { 'x-razorpay-signature': 'forged' }))).status, 400);
assert.equal((await webhook(req(event, { 'x-razorpay-signature': sign(event, 'fake-hook') }))).status, 200);
// Demo without a database: test keys work, live keys are refused.
delete process.env.SUPABASE_URL;
const signed = { ...paid, razorpay_signature: sign('order_1|pay_1', 'fake-secret') };
const before = writes.length;
assert.equal((await createOrder(req({ items, customer }))).status, 200);
assert.equal((await verify(req(signed))).status, 200);
assert.equal((await verify(req({ ...paid, razorpay_signature: 'forged' }))).status, 400);
assert.equal(writes.length, before);
process.env.RAZORPAY_KEY_ID = 'rzp_live_fake';
assert.equal((await createOrder(req({ items, customer }))).status, 503);
assert.equal((await verify(req(signed))).status, 400);
console.log('payment ok');

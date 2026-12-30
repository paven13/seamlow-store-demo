import { db, markPaid } from '../../../lib/store.js';
import { validSignature } from '../../../lib/payment.js';

// The browser says "I paid". Believe it only if Razorpay's signature matches.
export async function POST(request) {
  const b = (await request.json().catch(() => null)) ?? {};
  const signed = `${b.razorpay_order_id}|${b.razorpay_payment_id}`;
  const client = db();
  const demo = process.env.RAZORPAY_KEY_ID?.startsWith('rzp_test_');
  if ((!client && !demo) || !validSignature(signed, b.razorpay_signature, process.env.RAZORPAY_KEY_SECRET)) {
    return Response.json({ ok: false }, { status: 400 });
  }
  const ok = client ? await markPaid(b.razorpay_order_id, b.razorpay_payment_id) : true;
  return Response.json({ ok }, { status: ok ? 200 : 404 });
}

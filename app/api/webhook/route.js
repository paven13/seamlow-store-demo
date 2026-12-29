import { db, markPaid } from '../../../lib/store.js';
import { validSignature } from '../../../lib/payment.js';

// Razorpay calls this itself, so an order is marked paid even if the buyer closes the tab.
export async function POST(request) {
  const raw = await request.text(); // the signature covers the exact bytes
  if (!db() || !validSignature(raw, request.headers.get('x-razorpay-signature'), process.env.RAZORPAY_WEBHOOK_SECRET)) {
    return new Response('bad signature', { status: 400 });
  }
  const event = JSON.parse(raw);
  if (event.event === 'order.paid') {
    await markPaid(event.payload.order.entity.id, event.payload.payment.entity.id);
  }
  return new Response('ok');
}

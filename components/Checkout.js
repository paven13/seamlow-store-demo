'use client';
import { useState } from 'react';
import { useBag } from './Providers.js';

const FIELDS = [
  ['name', 'Full name', 'name'], ['phone', 'Mobile number', 'tel-national', { type: 'tel', inputMode: 'numeric' }], ['email', 'Email', 'email', { type: 'email' }],
  ['address', 'House, street and area', 'street-address'], ['city', 'City', 'address-level2'], ['pincode', 'PIN code', 'postal-code', { inputMode: 'numeric' }],
];

const loadRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(); };
    document.body.append(script);
  });

const post = async (url, data) => {
  const reply = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const body = await reply.json();
  if (!reply.ok) throw new Error(body.error || 'Something went wrong. Try again.');
  return body;
};

export default function Checkout({ onPaid }) {
  const { items, setItems } = useBag();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function pay(event) {
    event.preventDefault();
    const customer = Object.fromEntries(new FormData(event.target));
    setBusy(true);
    setMessage('');
    try {
      await loadRazorpay().catch(() => { throw new Error('Could not load Razorpay. Check your connection.'); });
      const order = await post('/api/order', { items, customer });
      new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: 'INR',
        name: 'SEAMLOW',
        prefill: { name: customer.name, email: customer.email, contact: customer.phone },
        theme: { color: '#0b0b0b' },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (response) => {
          try {
            await post('/api/verify', response);
            setItems([]);
            onPaid(order.orderId);
          } catch {
            setMessage(`We could not confirm your payment. Do not pay again. Contact the store with order ${order.orderId}.`);
          }
        },
      }).open();
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <form className="checkout" onSubmit={pay}>
      <h2>Delivery details</h2>
      {FIELDS.map(([name, label, autoComplete, extra]) => (
        <label key={name}>{label}<input name={name} autoComplete={autoComplete} {...extra} required maxLength={200} /></label>
      ))}
      <button className="btn" disabled={busy}>{busy ? 'Opening payment…' : 'Pay with Razorpay'}</button>
      <p role="alert">{message}</p>
    </form>
  );
}

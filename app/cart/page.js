'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useBag } from '../../components/Providers.js';
import Rise from '../../components/Rise.js';
import Checkout from '../../components/Checkout.js';
import { photo, rupees } from '../../lib/products.js';
import { total } from '../../lib/bag.js';

export default function CartPage() {
  const { items, setItems, ready, products } = useBag();
  const [paid, setPaid] = useState('');
  if (paid) {
    return (
      <section className="wrap page cart">
        <Rise text="Thank you" />
        <p>Payment received. Your order number is {paid}. <Link href="/shop">Shop trousers</Link></p>
      </section>
    );
  }
  return (
    <section className="wrap page cart">
      <Rise text="Your cart" />
      {ready && items.length === 0 && <p>Your cart is empty. <Link href="/shop">Shop trousers</Link></p>}
      {items.map((item) => {
        const p = products.find((x) => x.slug === item.slug);
        return (
          <div className="line" key={item.slug + item.size}>
            <img src={photo(p.img, 160)} alt="" />
            <div>
              <Link href={`/product/${p.slug}`}>{p.name}</Link>
              <p>Waist {item.size}, quantity {item.qty}</p>
              <button onClick={() => setItems(items.filter((i) => i !== item))} aria-label={`Remove ${p.name}, waist ${item.size}`}>Remove</button>
            </div>
            <p>{rupees(p.price * item.qty)}</p>
          </div>
        );
      })}
      {items.length > 0 && (
        <>
          <p className="product__price">Total {rupees(total(items, products))}</p>
          <Checkout onPaid={setPaid} />
        </>
      )}
    </section>
  );
}

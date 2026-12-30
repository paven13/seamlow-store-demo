'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SIZES } from '../lib/products.js';
import { add } from '../lib/bag.js';
import { useBag } from './Providers.js';

export default function AddToBag({ slug }) {
  const { setItems, ready } = useBag();
  const [size, setSize] = useState(null);
  const [message, setMessage] = useState('');
  return (
    <>
      <p id="sizes">Waist size (inches)</p>
      <div className="fits__tabs" role="group" aria-labelledby="sizes">
        {SIZES.map((s) => (
          <button key={s} aria-pressed={s === size} onClick={() => { setSize(s); setMessage(''); }}>{s}</button>
        ))}
      </div>
      <button className="btn" disabled={!ready} onClick={() => {
        if (!size) return setMessage('Choose a waist size first.');
        setItems((items) => add(items, slug, size));
        setMessage(`Added size ${size} to your cart.`);
      }}>Add to cart</button>
      <p role="status">{message} {message.startsWith('Added') && <Link href="/cart">See your cart</Link>}</p>
    </>
  );
}

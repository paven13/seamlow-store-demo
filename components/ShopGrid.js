'use client';
import { useState } from 'react';
import { FITS } from '../lib/products.js';
import ProductCard from './ProductCard.js';
import { useBag } from './Providers.js';

export default function ShopGrid({ initial }) {
  const [fit, setFit] = useState(initial);
  const { products } = useBag();
  const list = fit === 'all' ? products : products.filter((p) => p.fit === fit);
  return (
    <>
      <div className="fits__tabs">
        {[{ id: 'all', name: 'All' }, ...FITS].map((f) => (
          <button key={f.id} aria-pressed={fit === f.id} onClick={() => setFit(f.id)}>{f.name}</button>
        ))}
      </div>
      <div className="grid">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </>
  );
}

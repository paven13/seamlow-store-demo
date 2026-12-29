'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FITS } from '../lib/products.js';
import { useBag } from './Providers.js';
import { trouser } from './silhouette.js';
import ProductCard from './ProductCard.js';

export default function FitSwitcher() {
  const [index, setIndex] = useState(1);
  const { products } = useBag();
  const path = useRef(null);
  const first = useRef(trouser(FITS[1].id));
  const fit = FITS[index];

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(path.current, { attr: { d: trouser(fit.id) }, duration: reduce ? 0 : 0.6, ease: 'power3.inOut', overwrite: true });
  }, [fit.id]);

  return (
    <section className="wrap fits">
      <h2 className="rule">Compare the four fits</h2>
      <div className="fits__names">
        {FITS.map((f, i) => (
          <button key={f.id} aria-pressed={i === index} onClick={() => setIndex(i)}>{f.name}</button>
        ))}
      </div>
      <input type="range" min="0" max={FITS.length - 1} value={index} aria-label="Drag to change fit" aria-valuetext={fit.name}
        onChange={(e) => setIndex(Number(e.target.value))} />
      <div className="grid">
        <div className="fits__shape">
          <svg viewBox="0 0 200 400" role="img" aria-label={`${fit.name} outline`}>
            <path ref={path} d={first.current} />
          </svg>
          <p>{fit.line}</p>
          <Link href={`/shop?fit=${fit.id}`}>Shop {fit.name.toLowerCase()}</Link>
        </div>
        {products.filter((p) => p.fit === fit.id).slice(0, 3).map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}

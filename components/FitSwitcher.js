'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FITS } from '../lib/products.js';
import { useBag } from './Providers.js';
import { shape, trouser } from './silhouette.js';
import ProductCard from './ProductCard.js';

export default function FitSwitcher() {
  const [index, setIndex] = useState(1);
  const { products } = useBag();
  const path = useRef(null);
  const first = useRef(trouser(FITS[1].id));
  const fit = FITS[index];

  const knee = useRef(null);
  const hem = useRef(null);
  const { ko, ki, ho, hi, y } = shape(fit.id);

  useEffect(() => {
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.6;
    const to = (target, attr) => gsap.to(target, { attr, duration, ease: 'power3.inOut', overwrite: true });
    const s = shape(fit.id);
    to(path.current, { d: trouser(fit.id) });
    // A measuring line across the right leg, with a tick at each end.
    const line = (x1, x2, at) => `M${x1} ${at - 7}v14M${x1} ${at}H${x2}M${x2} ${at - 7}v14`;
    to(knee.current, { d: line(s.ki, s.ko, 240) });
    to(hem.current, { d: line(s.hi, s.ho, s.y + 12) });
  }, [fit.id]);

  const meters = [['Knee room', (ko - ki) / 70], ['Hem opening', (ho - hi) / 68], ['Length', (y - 20) / 410]];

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
      <div className="fitroom">
        {/* The key restarts the slide-in each time the fit changes. */}
        <span key={fit.id} className="fitroom__word" aria-hidden="true">{fit.name}</span>
        <p className="fitroom__line">{fit.line}</p>
        <svg viewBox="0 0 200 410" role="img" aria-label={`${fit.name} outline`}>
          <path ref={path} className="fitroom__body" d={first.current} />
          <path ref={knee} className="fitroom__measure" />
          <path ref={hem} className="fitroom__measure" />
        </svg>
        <div className="fitroom__side">
          <dl>
            {meters.map(([label, amount]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><i style={{ transform: `scaleX(${amount})` }} /><span className="sr">{Math.round(amount * 100)} percent</span></dd>
              </div>
            ))}
          </dl>
          <Link className="fitroom__shop" href={`/shop?fit=${fit.id}`}>Shop {fit.name}</Link>
        </div>
      </div>
      <div className="grid fits__picks">
        {products.filter((p) => p.fit === fit.id).slice(0, 3).map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}

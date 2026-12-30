'use client';
import { useEffect, useRef, useState } from 'react';
import { photo } from '../lib/products.js';

// Product photos on a swipeable track. With two or more it also slides by itself
// until the shopper takes over.
export default function Shots({ ids, name }) {
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [over, setOver] = useState(false);

  const show = (i) => track.current.scrollTo({ left: track.current.children[i].offsetLeft, behavior: 'smooth' });

  useEffect(() => {
    if (ids.length < 2 || !auto || over || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => show((at + 1) % ids.length), 3000);
    return () => clearTimeout(timer);
  }, [at, auto, over, ids.length]);

  return (
    <div className="product__shots" onPointerEnter={() => setOver(true)} onPointerLeave={() => setOver(false)}>
      <div className="shots__track" ref={track} onPointerDown={() => setAuto(false)}
        onScroll={(e) => setAt(Math.round(e.target.scrollLeft / e.target.clientWidth))}>
        {ids.map((id, i) => <img key={id} src={photo(id, 1000)} alt={`${name}, photo ${i + 1}`} />)}
      </div>
      {ids.length > 1 && (
        <div className="shots__dots">
          {ids.map((id, i) => (
            <button key={id} aria-label={`Show photo ${i + 1}`} aria-current={at === i} onClick={() => { setAuto(false); show(i); }} />
          ))}
        </div>
      )}
    </div>
  );
}

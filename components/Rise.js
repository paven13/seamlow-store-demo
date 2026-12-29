'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// A giant page title whose letters rise into place.
export default function Rise({ text }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('i', { delay: document.documentElement.classList.contains('in-transit') ? 0.5 : 0, yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.04 });
    });
  }, { scope: ref });
  return (
    <h1 className="giant" ref={ref} aria-label={text}>
      {[...text].map((c, i) => <i key={i} aria-hidden="true">{c === ' ' ? '\u00a0' : c}</i>)}
    </h1>
  );
}

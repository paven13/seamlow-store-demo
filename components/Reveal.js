'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Wipes its children into view, once.
export default function Reveal({ children, className }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(ref.current.children, {
        clipPath: 'inset(100% 0 0 0)', duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'clipPath',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

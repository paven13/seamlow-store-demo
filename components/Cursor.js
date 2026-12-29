'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// A round "View more" that follows the mouse over product cards.
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const x = gsap.quickTo(ref.current, 'x', { duration: 0.4, ease: 'power3' });
    const y = gsap.quickTo(ref.current, 'y', { duration: 0.4, ease: 'power3' });
    const move = (e) => {
      x(e.clientX);
      y(e.clientY);
      ref.current.classList.toggle('is-on', !!e.target.closest?.('.card'));
    };
    const hide = () => ref.current.classList.remove('is-on');
    addEventListener('pointermove', move);
    addEventListener('click', hide);
    return () => { removeEventListener('pointermove', move); removeEventListener('click', hide); };
  }, []);
  return <div className="cursor" ref={ref} aria-hidden="true"><span>View more</span></div>;
}

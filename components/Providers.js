'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clean } from '../lib/bag.js';

gsap.registerPlugin(ScrollTrigger);
const Bag = createContext(null);
export const useBag = () => useContext(Bag);

export default function Providers({ children, products }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const lenis = useRef(null);

  useEffect(() => {
    try { setItems(clean(JSON.parse(localStorage.getItem('bag')), products)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem('bag', JSON.stringify(items)); } catch {}
  }, [items, ready]);

  // One animation loop for both Lenis and GSAP.
  useEffect(() => {
    const tick = (t) => lenis.current?.lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const off = lenis.current?.lenis?.on('scroll', ScrollTrigger.update);
    return () => { gsap.ticker.remove(tick); off?.(); };
  }, []);

  return (
    <ReactLenis root ref={lenis} options={{ autoRaf: false }}>
      <Bag.Provider value={{ items, setItems, ready, products }}>{children}</Bag.Provider>
    </ReactLenis>
  );
}

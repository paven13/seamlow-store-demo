'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { photo } from '../lib/products.js';
import { useBag } from './Providers.js';

const NAME = [...'SEAMLOW'];

export default function Intro() {
  const { products } = useBag();
  const root = useRef(null);
  const tl = useRef(null);
  const [done, setDone] = useState(false);
  const shots = products.slice(0, 10);

  useEffect(() => {
    // The inline script in layout.js adds this class when motion is turned off.
    if (document.documentElement.classList.contains('no-intro')) return setDone(true);
    let alive = true;
    const ctx = gsap.context(() => {
      const count = { n: 0 };
      const number = root.current.querySelector('.intro__count');
      tl.current = gsap.timeline({ paused: true, onComplete: () => setDone(true) })
        .to(count, { n: 100, duration: 2.6, ease: 'power2.inOut', onUpdate: () => { number.textContent = String(Math.round(count.n)).padStart(3, '0'); } }, 0)
        .from('.intro__name span', { autoAlpha: 0, yPercent: 40, duration: 0.3, stagger: { each: 0.14, from: 'random' } }, 0.1)
        .fromTo('.intro__shot', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, rotation: () => gsap.utils.random(-14, 14), duration: 0.22, stagger: 0.22, ease: 'back.out(2)' }, 0.25)
        .to('.intro__shot', { scale: 0, duration: 0.45, stagger: { each: 0.03, from: 'end' }, ease: 'power3.in' }, 2.7)
        .to('.intro__name span', { yPercent: 120, duration: 0.45, stagger: 0.05, ease: 'power3.in' }, 2.8)
        .to(['.intro__count', '.intro__skip'], { autoAlpha: 0, duration: 0.2 }, 3)
        .to(root.current, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, 3.35);
    }, root);
    // Start once the photos are ready, but never wait more than 1.5 seconds.
    const images = [...root.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
    Promise.race([Promise.all(images), new Promise((r) => setTimeout(r, 1500))]).then(() => alive && tl.current.play());
    return () => { alive = false; ctx.revert(); };
  }, []);

  if (done) return null;
  return (
    <div className="intro" ref={root}>
      <div className="intro__stack" aria-hidden="true">
        {shots.map((p) => <img className="intro__shot" key={p.slug} src={photo(p.img, 400)} alt="" />)}
      </div>
      <p className="intro__name" aria-label="SEAMLOW">
        {NAME.map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}
      </p>
      <p className="intro__count" aria-hidden="true">000</p>
      <button className="intro__skip" onClick={() => tl.current?.progress(1)}>Skip intro</button>
    </div>
  );
}

'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';

// Every link inside the site: a panel rises, the page changes underneath, the panel lifts away.
export default function Transition() {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const lenis = useLenis();
  const veil = useRef(null);
  const busy = useRef(false);
  const stuck = useRef(null);

  const leave = () => {
    if (!busy.current) return;
    clearTimeout(stuck.current);
    gsap.timeline({ onComplete: () => { busy.current = false; gsap.set(veil.current, { autoAlpha: 0 }); document.documentElement.classList.remove('in-transit'); } })
      .to(veil.current.querySelectorAll('span'), { yPercent: -110, duration: 0.35, ease: 'power3.in', stagger: { each: 0.03, from: 'random' } }, 0.15)
      .to(veil.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, 0.45);
  };

  // The address changed, so the new page is in place.
  useEffect(() => {
    if (!busy.current) return;
    lenis?.scrollTo(0, { immediate: true, force: true });
    leave();
  }, [pathname, query]);

  useEffect(() => {
    const click = (e) => {
      const link = e.target.closest?.('a[href]');
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname + url.search === location.pathname + location.search) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault(); // Next's <Link> then leaves the navigation to us.
      if (busy.current) return;
      busy.current = true;
      document.documentElement.classList.add('in-transit');
      gsap.timeline({
        onComplete: () => {
          router.push(url.pathname + url.search + url.hash);
          stuck.current = setTimeout(leave, 6000); // never leave the screen covered
        },
      })
        .set(veil.current, { autoAlpha: 1, yPercent: 100 })
        .to(veil.current, { yPercent: 0, duration: 0.6, ease: 'expo.inOut' })
        .fromTo(veil.current.querySelectorAll('span'), { yPercent: 110 }, { yPercent: 0, duration: 0.4, ease: 'power3.out', stagger: { each: 0.04, from: 'random' } }, 0.3);
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, [router]);

  return (
    <div className="veil" ref={veil} aria-hidden="true">
      <p>{[...'SEAMLOW'].map((letter, i) => <span key={i}>{letter}</span>)}</p>
    </div>
  );
}

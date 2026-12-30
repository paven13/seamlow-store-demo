'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBag } from './Providers.js';
import { Mark } from './Logo.js';

export default function Header() {
  const { items } = useBag();
  const path = usePathname();
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <header className="nav">
      <Link href="/" className="logo"><Mark />ASHFIT</Link>
      <nav>
        <Link href="/shop" aria-current={path === '/shop' ? 'page' : undefined}>Shop</Link>
        <Link href="/cart" aria-current={path === '/cart' ? 'page' : undefined}>Cart ({count})</Link>
      </nav>
    </header>
  );
}

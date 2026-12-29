import { Suspense } from 'react';
import { Archivo } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import Providers from '../components/Providers.js';
import Header from '../components/Header.js';
import Intro from '../components/Intro.js';
import Cursor from '../components/Cursor.js';
import Transition from '../components/Transition.js';
import { getProducts } from '../lib/store.js';
import { FITS } from '../lib/products.js';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font' });

// Pick up product changes from the database within a minute.
export const revalidate = 60;

// Colours the phone's browser bar to match the page.
export const viewport = { themeColor: '#ede4dd' };

export const metadata = {
  title: 'SEAMLOW: baggy, bootcut and Korean trousers',
  description: 'Trousers for men in four fits: bootcut, baggy, straight and Korean. Demo store.',
};

// Runs before the page paints: skips the intro if motion is off.
const boot = `try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}`;

export default async function RootLayout({ children }) {
  const products = await getProducts();
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript><style>{'.intro{display:none}'}</style></noscript>
      </head>
      <body>
        <Providers products={products}>
          <Intro />
          <Cursor />
          <Suspense><Transition /></Suspense>
          <Header />
          <main>{children}</main>
          <footer className="wrap foot">
            <nav aria-label="Footer">
              {FITS.map((f) => <Link key={f.id} href={`/shop?fit=${f.id}`}>{f.name}</Link>)}
              <Link href="/bag">Bag</Link>
            </nav>
            <p>Demo store. © 2026 SEAMLOW. Photographs via Unsplash.</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}

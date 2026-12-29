import Link from 'next/link';
import FitSwitcher from '../components/FitSwitcher.js';
import ProductCard from '../components/ProductCard.js';
import Reveal from '../components/Reveal.js';
import { getProducts } from '../lib/store.js';

const TOP = ['teal-baggy', 'canal-bootcut', 'black-pleat', 'mid-straight'];
const WIDE = ['pale-bootcut', 'brown-drape', 'stitch-baggy']; // the last one is shown large

export default async function Home() {
  const products = await getProducts();
  const pick = (slugs) => slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return (
    <>
      <section className="wrap hero">
        <svg className="wordmark" viewBox="0 0 714 176" aria-hidden="true">
          <text x="-4" y="174" textLength="720" lengthAdjust="spacingAndGlyphs">ASHFIT</text>
        </svg>
        <p className="tagline">Cut loose, fit right.</p>
        <div className="info">
          <p>ASHFIT</p>
          <div>
            <h1>Baggy, bootcut and Korean trousers for men</h1>
            <p>Four fits, waist 28 to 36, from ₹1,699.</p>
          </div>
          <Link href="/shop">Shop all trousers</Link>
          <p>© 2026</p>
        </div>
      </section>
      <section className="wrap" aria-label="Featured trousers">
        <Reveal className="grid">{pick(TOP).map((p) => <ProductCard key={p.slug} product={p} />)}</Reveal>
        <Reveal className="grid grid--wide">{pick(WIDE).map((p) => <ProductCard key={p.slug} product={p} size={1100} />)}</Reveal>
      </section>
      <FitSwitcher />
    </>
  );
}

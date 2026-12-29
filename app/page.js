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
        {/* One line on wide screens, two on tall ones. Both stretch to fill the space left. */}
        <svg className="wordmark wordmark--wide" viewBox="0 0 1000 176" preserveAspectRatio="none" aria-hidden="true">
          <text x="-4" y="173" textLength="1008" lengthAdjust="spacingAndGlyphs">SEAMLOW</text>
        </svg>
        <svg className="wordmark wordmark--tall" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
          <text x="-4" y="173" textLength="1008" lengthAdjust="spacingAndGlyphs">SEAM</text>
          <text x="-4" y="357" textLength="1008" lengthAdjust="spacingAndGlyphs">LOW</text>
        </svg>
        <div className="info">
          <p>SEAMLOW</p>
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

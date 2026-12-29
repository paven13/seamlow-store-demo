import Rise from '../../components/Rise.js';
import ShopGrid from '../../components/ShopGrid.js';
import { FITS } from '../../lib/products.js';

export default async function Shop({ searchParams }) {
  const { fit } = await searchParams;
  const initial = FITS.some((f) => f.id === fit) ? fit : 'all';
  return (
    <section className="wrap page">
      <Rise text="Shop" />
      <ShopGrid key={initial} initial={initial} />
    </section>
  );
}

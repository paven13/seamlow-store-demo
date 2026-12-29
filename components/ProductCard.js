import Link from 'next/link';
import { FITS, photo, rupees } from '../lib/products.js';

export default function ProductCard({ product, size = 700 }) {
  // With no second photo, hover shows a close-up of the fabric.
  const second = product.alt !== product.img ? photo(product.alt, size) : `${photo(product.img, size)}&crop=focalpoint&fp-y=0.62&fp-z=2.4`;
  return (
    <Link href={`/product/${product.slug}`} className="card">
      <span className="card__img">
        <img src={photo(product.img, size)} alt={product.name} loading="lazy" />
        <img className="card__alt" src={second} alt="" loading="lazy" />
      </span>
      <span className="card__row"><span>{product.name}</span><span>{rupees(product.price)}</span></span>
      <span className="card__tag">{FITS.find((f) => f.id === product.fit)?.name}</span>
    </Link>
  );
}

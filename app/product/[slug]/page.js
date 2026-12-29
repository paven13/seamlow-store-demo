import { notFound } from 'next/navigation';
import AddToBag from '../../../components/AddToBag.js';
import { FITS, photo, rupees } from '../../../lib/products.js';
import { getProducts } from '../../../lib/store.js';

export const generateStaticParams = async () => (await getProducts()).map(({ slug }) => ({ slug }));

export default async function Product({ params }) {
  const { slug } = await params;
  const product = (await getProducts()).find((p) => p.slug === slug);
  if (!product) notFound();
  const fit = FITS.find((f) => f.id === product.fit);
  const shots = [...new Set([product.img, product.alt])];
  return (
    <section className="wrap page product">
      <div className="product__shots">
        {shots.map((id, i) => <img key={id} src={photo(id, 1000)} alt={`${product.name}, photo ${i + 1}`} />)}
      </div>
      <div className="product__info">
        <h1>{product.name}</h1>
        <p className="product__price">{rupees(product.price)}</p>
        <p>{fit.name} fit. {fit.line}</p>
        <AddToBag key={product.slug} slug={product.slug} />
      </div>
    </section>
  );
}

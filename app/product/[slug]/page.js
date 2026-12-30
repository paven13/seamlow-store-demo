import { notFound } from 'next/navigation';
import AddToBag from '../../../components/AddToBag.js';
import Shots from '../../../components/Shots.js';
import { ABOUT, FITS, rupees } from '../../../lib/products.js';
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
      <Shots key={product.slug} ids={shots} name={product.name} />
      <div className="product__info">
        <h1>{product.name}</h1>
        <p className="product__price">{rupees(product.price)}</p>
        {ABOUT[slug] && <p className="product__about">{ABOUT[slug]}</p>}
        <p>{fit.name} fit. {fit.line}</p>
        <AddToBag key={product.slug} slug={product.slug} />
      </div>
    </section>
  );
}

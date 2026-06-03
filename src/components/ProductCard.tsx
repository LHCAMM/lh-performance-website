import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../data/products';
import { ProductMockup } from './ProductMockup';
import { useQuote } from '../context/QuoteContext';

const categoryLabel: Record<Product['category'], string> = {
  apparel: 'Apparel',
  gear: 'Training Gear',
  digital: 'Digital',
  training: 'Training Service',
};

export const ProductCard = ({ product }: { product: Product }) => {
  const { add, setDrawerOpen } = useQuote();
  const navigate = useNavigate();

  return (
    <article className="product-card group flex flex-col border border-ink-700/60 bg-ink-900/50 shadow-card">
      <div className="relative aspect-square overflow-hidden border-b border-ink-700/60">
        <ProductMockup kind={product.mockup} />
        <span className="badge absolute left-3 top-3">Quote-Based</span>
        <span className="absolute right-3 top-3 text-[10px] font-semibold uppercase tracking-ultra text-bone/55">
          {categoryLabel[product.category]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-xl leading-tight tracking-wide text-bone">{product.name}</h3>
          <p className="mt-1 text-[12px] uppercase tracking-ultra text-bone/45">{product.tagline}</p>
        </div>
        <p className="text-sm leading-relaxed text-bone/70">{product.description}</p>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-[12px] text-bone/55">
          {product.customization.map((opt) => (
            <li key={opt} className="flex items-start gap-2">
              <span className="mt-2 inline-block h-1 w-1 bg-accent" />
              <span>{opt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 border-t border-ink-700/60 pt-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-ultra text-bone/50">
            <span>Custom invoice</span>
            <span>Built to order</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                add({ slug: product.slug, name: product.name });
                setDrawerOpen(true);
              }}
              className="btn-outline flex-1"
            >
              Add to Quote
            </button>
            <button
              type="button"
              onClick={() => {
                add({ slug: product.slug, name: product.name });
                navigate(`/contact?item=${encodeURIComponent(product.slug)}`);
              }}
              className="btn-primary flex-1"
            >
              Request Invoice
            </button>
          </div>
          <Link
            to={`/contact?item=${encodeURIComponent(product.slug)}`}
            className="text-[11px] uppercase tracking-ultra text-bone/45 hover:text-accent"
          >
            Or call for quote →
          </Link>
        </div>
      </div>
    </article>
  );
};

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { products, Product } from '../data/products';

const filters: { key: Product['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'apparel', label: 'Apparel' },
  { key: 'gear', label: 'Training Gear' },
  { key: 'digital', label: 'Digital Plans' },
  { key: 'training', label: 'Training Services' },
];

const Shop = () => {
  const [active, setActive] = useState<(typeof filters)[number]['key']>('all');
  const visible = active === 'all' ? products : products.filter((p) => p.category === active);

  return (
    <>
      <section className="border-b border-ink-700/60 bg-grid-fade">
        <div className="container-x py-20 md:py-24">
          <div className="eyebrow">Shop / Quote Products</div>
          <h1 className="display-1 mt-4 text-bone">
            BROWSE THE LINEUP.
            <br />
            <span className="text-accent">REQUEST AN INVOICE.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/70">
            Custom apparel, training gear, digital plans, and athlete development. Every product is
            quote-based — pricing varies with quantity, size run, customization, and package type.
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                className={`btn ${
                  active === f.key
                    ? 'bg-accent text-ink-950'
                    : 'border border-ink-600 text-bone/75 hover:border-bone hover:text-bone'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-20">
        {visible.length === 0 ? (
          <p className="text-bone/60">No products match this filter.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-ink-700/60 bg-ink-900/40">
        <div className="container-x grid gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHeader
              eyebrow="Bulk · Team · Facility"
              title="Need a team package?"
              description="LH Performance regularly builds team apparel and gear bundles. Send the team name, size run, color preference, and approximate quantity — we'll send back a custom invoice."
            />
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:items-end md:justify-center">
            <Link to="/contact" className="btn-primary w-full md:w-auto">
              Request a Team Quote
            </Link>
            <Link to="/services" className="btn-outline w-full md:w-auto">
              Explore Training Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Shop;

import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { ProductCard } from '../components/ProductCard';
import { Marquee } from '../components/Marquee';
import { products } from '../data/products';
import { BUSINESS } from '../data/business';

const featureCards = [
  {
    eyebrow: '01',
    title: 'Custom Apparel',
    body: 'Tees, shorts, hoodies, hats. Quote-based around quantity, size run, and branding.',
    to: '/shop',
  },
  {
    eyebrow: '02',
    title: 'Training Gear',
    body: 'Lifting straps, wrist wraps, bands, slides — built for athletes who train hard.',
    to: '/shop',
  },
  {
    eyebrow: '03',
    title: 'Digital Plans',
    body: 'Custom training and nutrition PDFs, scoped to your sport, history, and goals.',
    to: '/plans',
  },
  {
    eyebrow: '04',
    title: 'Baseball Training',
    body: 'In-person performance sessions and 4-week athlete development programs.',
    to: '/services',
  },
];

const featured = ['training-tee', 'premium-hoodie', 'lifting-straps', 'mobility-band-set', 'baseball-performance-session', '4-week-athlete-program'];

const Home = () => {
  const previewProducts = products.filter((p) => featured.includes(p.slug));

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-grid-fade">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-noise opacity-30 mix-blend-overlay"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="container-x relative grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-32">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt=""
                className="h-12 w-12 rounded-sm ring-1 ring-ink-600/60"
              />
              <span className="eyebrow">{BUSINESS.location} · {BUSINESS.legalName}</span>
            </div>
            <h1 className="display-1 mt-8 text-bone">
              PERFORMANCE
              <br />
              GEAR.
              <br />
              <span className="text-accent">BUILT TO ORDER.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/70">
              {BUSINESS.legalName} provides custom athletic apparel, training gear, digital plans, and
              baseball performance services. Browse the options, request a quote, and receive a custom
              invoice built around your needs.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Request a Custom Quote
              </Link>
              <Link to="/shop" className="btn-outline">
                Build Your Package
              </Link>
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn-ghost">
                Call for Quote — {BUSINESS.phone}
              </a>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ink-700/60 pt-6 text-bone/60">
              <div>
                <div className="font-display text-3xl text-bone">15+</div>
                <div className="text-[11px] uppercase tracking-ultra">Products & Services</div>
              </div>
              <div>
                <div className="font-display text-3xl text-bone">100%</div>
                <div className="text-[11px] uppercase tracking-ultra">Quote-Based</div>
              </div>
              <div>
                <div className="font-display text-3xl text-bone">OH</div>
                <div className="text-[11px] uppercase tracking-ultra">Perrysburg HQ</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="relative border border-ink-700/60 bg-ink-900/60 p-6 shadow-card">
              <div className="flex items-center justify-between border-b border-ink-700/60 pb-4">
                <span className="eyebrow">Sample Invoice</span>
                <span className="text-[10px] uppercase tracking-ultra text-bone/40">PREVIEW</span>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                {[
                  ['Training Tee', 'Team run — qty 24'],
                  ['Premium Hoodie', 'Branded · qty 12'],
                  ['Lifting Straps', 'Athlete package'],
                  ['4-Week Athlete Program', '1 × athlete'],
                ].map(([label, sub]) => (
                  <div key={label} className="flex items-center justify-between border-b border-ink-700/40 pb-2">
                    <div>
                      <div className="font-semibold text-bone">{label}</div>
                      <div className="text-[11px] uppercase tracking-ultra text-bone/45">{sub}</div>
                    </div>
                    <span className="font-display text-lg tracking-wide text-accent">QUOTE</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-ink-700/60 pt-4">
                <span className="eyebrow">Total</span>
                <span className="font-display text-xl tracking-ultra text-bone">CUSTOM INVOICE</span>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-ultra text-bone/45">
                Pricing built per order — never generic checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* FEATURE CARDS */}
      <section className="container-x py-20 md:py-28">
        <SectionHeader
          eyebrow="What We Build"
          title={<>Apparel. Gear. Plans.<br /> Athlete Development.</>}
          description="Performance gear, training plans, and athlete development — built to order. Pick a category to start your custom quote."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group flex flex-col justify-between border border-ink-700/60 bg-ink-900/40 p-6 transition-colors hover:border-accent/60 hover:bg-ink-900/80"
            >
              <div>
                <div className="eyebrow">{card.eyebrow}</div>
                <div className="mt-6 font-display text-3xl leading-tight tracking-wide text-bone">
                  {card.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-bone/65">{card.body}</p>
              </div>
              <div className="mt-8 flex items-center justify-between text-[11px] uppercase tracking-ultra text-bone/45 group-hover:text-accent">
                <span>Explore</span>
                <span aria-hidden>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* QUOTE EXPLANATION */}
      <section className="border-y border-ink-700/60 bg-ink-900/40">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <div className="eyebrow">How Pricing Works</div>
            <h2 className="display-2 mt-3 text-bone">
              Custom invoices.<br />
              <span className="text-accent">No generic checkout.</span>
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-bone/75">
              Most LH Performance items are customized by quantity, size, color, package type, or athlete
              needs. Instead of generic checkout pricing, we create a custom invoice so each order is
              accurate and built specifically for you.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ['01', 'Browse', 'Pick the apparel, gear, or training service you want.'],
                ['02', 'Request', 'Add items to your quote builder or call / email us.'],
                ['03', 'Invoice', 'Receive a custom invoice — accurate to your order.'],
              ].map(([n, t, d]) => (
                <div key={n} className="border-t border-ink-700/60 pt-4">
                  <div className="font-display text-3xl tracking-wide text-accent">{n}</div>
                  <div className="mt-2 font-semibold uppercase tracking-ultra text-bone">{t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-bone/65">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT PREVIEW GRID */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Featured"
            title="A preview of the lineup."
            description="A small sample of what athletes, teams, and gyms request. The full lineup lives on the Shop and Training pages."
          />
          <Link to="/shop" className="btn-outline">
            View All Products
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* WHY LH */}
      <section className="border-t border-ink-700/60 bg-ink-900/40">
        <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <div className="eyebrow">Why LH Performance</div>
            <h2 className="display-2 mt-3 text-bone">
              Built around the athlete.<br />
              <span className="text-accent">Not the cart.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-bone/70">
              LH Performance is a Perrysburg, Ohio operation focused on giving athletes, teams, and gyms a
              cleaner way to order custom gear and training. We trade generic checkout for accurate,
              custom invoices.
            </p>
            <Link to="/about" className="btn-outline mt-8 inline-flex">
              About LH Performance
            </Link>
          </div>
          <div className="md:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Direct quotes', 'Talk to a person. No bots, no surprise upcharges.'],
                ['Team-friendly', 'Bulk apparel, branded gear, and team package pricing.'],
                ['Athlete-focused', 'Plans and sessions built around real training goals.'],
                ['Premium feel', 'Cohesive branding, clean apparel, durable gear.'],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="border border-ink-700/60 bg-ink-950/60 p-5"
                >
                  <div className="font-display text-xl tracking-wide text-bone">{t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-bone/65">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="container-x py-20 md:py-28">
        <div className="relative isolate overflow-hidden border border-ink-700/60 bg-ink-900/60 p-10 md:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="eyebrow">Ready to Build Your Package</div>
              <h2 className="display-2 mt-3 text-bone">
                Start your custom invoice.<br />
                <span className="text-accent">Built around your goals.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-bone/70">
                Whether you need branded team apparel, athlete training, or a custom performance plan —
                send us the details and we'll build the invoice.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-5 md:items-end md:justify-center">
              <Link to="/contact" className="btn-primary w-full md:w-auto">
                Request a Custom Quote
              </Link>
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn-outline w-full md:w-auto">
                Call {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="btn-ghost w-full md:w-auto">
                Email LH Performance
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

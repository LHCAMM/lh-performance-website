import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { products } from '../data/products';
import { BUSINESS } from '../data/business';

const Services = () => {
  const services = products.filter((p) => p.category === 'training' || p.slug === 'custom-performance-plan');

  return (
    <>
      <section className="border-b border-ink-700/60 bg-grid-fade">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="eyebrow">Training Services</div>
            <h1 className="display-1 mt-4 text-bone">
              ATHLETE
              <br />
              DEVELOPMENT.
              <br />
              <span className="text-accent">BUILT FOR THE WORK.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/70">
              Baseball performance sessions, structured 4-week programs, and custom training plans.
              Athletes can call, text, or email to get a custom quote and invoice scoped to their sport,
              schedule, and goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn-primary">
                Call for Quote — {BUSINESS.phone}
              </a>
              <Link to="/contact" className="btn-outline">
                Request Invoice
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="border border-ink-700/60 bg-ink-900/60 p-6">
              <div className="eyebrow">Process</div>
              <ol className="mt-5 space-y-5">
                {[
                  ['Reach out', 'Send a message with your sport, training history, and goals.'],
                  ['Scope the work', 'We confirm session count, plan length, focus areas, and format.'],
                  ['Receive invoice', 'A custom invoice — accurate to the work — lands in your inbox.'],
                  ['Train', 'In-person sessions in Perrysburg, Ohio or remote performance plans.'],
                ].map(([title, body], i) => (
                  <li key={title} className="flex gap-4 border-b border-ink-700/40 pb-4 last:border-0 last:pb-0">
                    <div className="font-display text-3xl tracking-wide text-accent">0{i + 1}</div>
                    <div>
                      <div className="font-semibold uppercase tracking-ultra text-bone">{title}</div>
                      <p className="mt-1 text-sm leading-relaxed text-bone/65">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-24">
        <SectionHeader
          eyebrow="Services Lineup"
          title="Training built to order."
          description="Every service is quote-based. Pricing scales with athlete level, plan length, group size, and the focus you want."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="border-t border-ink-700/60 bg-ink-900/40">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-6">
            <SectionHeader
              eyebrow="What You Get"
              title="Programming with intention."
              description="Sessions and programs aren't generic. Every block is built around an athlete's sport demands, training age, and the season they're in."
            />
          </div>
          <div className="md:col-span-6">
            <ul className="grid gap-3">
              {[
                'Structured warm-ups and movement prep',
                'Strength, power, and on-field development',
                'Sport-specific work (especially baseball)',
                'Recovery, mobility, and athlete check-ins',
                'Optional nutrition guidance on PDF plans',
                'In-person or remote delivery',
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-4 border border-ink-700/60 bg-ink-950/40 px-4 py-3 text-sm text-bone/75"
                >
                  <span className="h-2 w-2 bg-accent" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="border border-ink-700/60 bg-ink-900/60 p-10 md:p-14">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="eyebrow">Ready to train</div>
              <h2 className="display-2 mt-3 text-bone">
                Tell us what you're training for.
              </h2>
              <p className="mt-4 leading-relaxed text-bone/70">
                Send your sport, training history, season timing, and goals. You'll get a custom invoice
                back with a clear scope of work.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <Link to="/contact" className="btn-primary w-full">
                Request a Custom Quote
              </Link>
              <a href={`mailto:${BUSINESS.email}`} className="btn-outline w-full">
                Email LH Performance
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;

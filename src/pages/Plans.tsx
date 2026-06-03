import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { products } from '../data/products';
import { BUSINESS } from '../data/business';

const Plans = () => {
  const digital = products.filter((p) => p.category === 'digital');

  return (
    <>
      <section className="border-b border-ink-700/60 bg-grid-fade">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="eyebrow">Custom Performance Plans</div>
            <h1 className="display-1 mt-4 text-bone">
              TRAINING.
              <br />
              NUTRITION.
              <br />
              <span className="text-accent">BUILT FOR YOU.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/70">
              Custom training and nutrition PDFs scoped to your sport, training history, schedule, and
              goals. Every plan is quote-based — pricing scales with plan length and detail.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Build Your Plan
              </Link>
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn-outline">
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="border border-ink-700/60 bg-ink-900/60 p-6">
              <div className="eyebrow">Pricing Note</div>
              <p className="mt-4 leading-relaxed text-bone/75">
                Custom pricing based on quantity, plan length, sport focus, and check-in cadence.
                <span className="block pt-3 text-accent">Contact us for a custom invoice.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeader
          eyebrow="Digital Lineup"
          title="Guides and custom plans."
          description="Pick a guide for general programming structure, or request a fully custom plan built around your sport and training."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {digital.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink-700/60 bg-ink-900/40">
        <div className="container-x py-20">
          <SectionHeader
            eyebrow="What's Inside"
            title={<>Every plan is structured around the athlete.</>}
            description="Plans aren't generic templates. Every block is built around training history, schedule, and goals — and revised as the work progresses."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Movement prep', 'Warm-ups, activation, and mobility blocks scoped to your sport.'],
              ['Strength blocks', 'Programming structured for the season and the athlete level.'],
              ['Power & speed', 'Plyometrics, sprint, and on-field readiness work.'],
              ['Recovery', 'Built-in recovery days, sleep guidance, and load management.'],
              ['Nutrition guidance', 'Optional nutrition framework for performance and body composition.'],
              ['Check-ins', 'Regular check-in cadence so the plan adjusts as you adapt.'],
            ].map(([t, d]) => (
              <div key={t} className="border border-ink-700/60 bg-ink-950/40 p-5">
                <div className="font-display text-xl tracking-wide text-bone">{t}</div>
                <p className="mt-2 text-sm leading-relaxed text-bone/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="border border-ink-700/60 bg-ink-900/60 p-10 md:p-14">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="eyebrow">Ready to start</div>
              <h2 className="display-2 mt-3 text-bone">Get your custom plan invoice.</h2>
              <p className="mt-4 leading-relaxed text-bone/70">
                Send sport, training age, season timing, and goals. We'll scope plan length and detail and
                send back an invoice.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <Link to="/contact" className="btn-primary w-full">
                Request Plan Invoice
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

export default Plans;

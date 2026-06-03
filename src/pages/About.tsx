import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { BUSINESS } from '../data/business';

const About = () => (
  <>
    <section className="border-b border-ink-700/60 bg-grid-fade">
      <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <div className="eyebrow">About {BUSINESS.legalName}</div>
          <h1 className="display-1 mt-4 text-bone">
            BUILT FOR
            <br />
            ATHLETES.
            <br />
            <span className="text-accent">PRICED PER ORDER.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/70">
            {BUSINESS.legalName} is a Perrysburg, Ohio operation. We build custom athletic apparel,
            training gear, digital plans, and baseball performance services around individual athletes,
            teams, and gyms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Contact LH Performance
            </Link>
            <Link to="/shop" className="btn-outline">
              Browse the Lineup
            </Link>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="flex h-full flex-col justify-between border border-ink-700/60 bg-ink-900/60 p-8">
            <img src="/assets/logo.png" alt="LH Performance" className="h-24 w-24 rounded-sm ring-1 ring-ink-600/60" />
            <div className="mt-6 grid gap-4 text-sm">
              <div>
                <div className="eyebrow">Location</div>
                <div className="mt-1 text-bone">{BUSINESS.location}</div>
              </div>
              <div>
                <div className="eyebrow">Phone</div>
                <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 block text-bone hover:text-accent">
                  {BUSINESS.phone}
                </a>
              </div>
              <div>
                <div className="eyebrow">Email</div>
                <a href={`mailto:${BUSINESS.email}`} className="mt-1 block break-all text-bone hover:text-accent">
                  {BUSINESS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="container-x py-20">
      <SectionHeader
        eyebrow="The Operation"
        title="A cleaner way to order custom gear and training."
        description="Generic checkout pricing doesn't work for branded apparel, team orders, or athlete training. Every order has different variables — quantity, size run, color, plan length, athlete focus. We build invoices around the variables instead of forcing them into a checkout box."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          ['Apparel & Gear', 'Tees, shorts, hoodies, hats, lifting straps, wraps, bands, slides, and more — quote-based and team-friendly.'],
          ['Digital Plans', 'Training guides and fully custom training + nutrition PDFs scoped to your sport and goals.'],
          ['Athlete Training', 'Baseball performance sessions and structured 4-week development blocks.'],
        ].map(([t, d]) => (
          <div key={t} className="border border-ink-700/60 bg-ink-900/40 p-6">
            <div className="font-display text-2xl tracking-wide text-bone">{t}</div>
            <p className="mt-3 text-sm leading-relaxed text-bone/65">{d}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="border-t border-ink-700/60 bg-ink-900/40">
      <div className="container-x grid gap-10 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="eyebrow">Standards</div>
          <h2 className="display-2 mt-3 text-bone">
            What we won't compromise on.
          </h2>
        </div>
        <div className="md:col-span-7">
          <ul className="grid gap-4">
            {[
              ['Quality first', 'Apparel and gear are spec\'d for athletes who actually train — not generic merch runs.'],
              ['Direct communication', 'You talk to a person from quote to invoice to delivery.'],
              ['Accurate invoices', 'Pricing reflects the order. No hidden adders, no surprise upcharges.'],
              ['Athlete-first programming', 'Training is built around the athlete in front of us — not a copy-paste template.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-5 border-b border-ink-700/60 pb-4 last:border-0">
                <span className="mt-3 h-2 w-2 shrink-0 bg-accent" aria-hidden />
                <div>
                  <div className="font-display text-xl tracking-wide text-bone">{t}</div>
                  <p className="mt-1 text-sm leading-relaxed text-bone/65">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="container-x py-20">
      <div className="border border-ink-700/60 bg-ink-900/60 p-10 md:p-14">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="eyebrow">Let's build</div>
            <h2 className="display-2 mt-3 text-bone">Start your custom quote.</h2>
            <p className="mt-4 leading-relaxed text-bone/70">
              Apparel, gear, plans, or training — send the details and we'll send back an invoice.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <Link to="/contact" className="btn-primary w-full">
              Request Custom Quote
            </Link>
            <a href={`tel:${BUSINESS.phoneE164}`} className="btn-outline w-full">
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default About;

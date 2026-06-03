import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';

export const Footer = () => (
  <footer className="border-t border-ink-700/60 bg-ink-950">
    <div className="container-x grid gap-12 py-16 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="LH Performance" className="h-12 w-12 rounded-sm ring-1 ring-ink-600/60" />
          <div>
            <div className="font-display text-2xl tracking-wide">{BUSINESS.brand.toUpperCase()}</div>
            <div className="text-[10px] uppercase tracking-ultra text-bone/50">{BUSINESS.tagline}</div>
          </div>
        </div>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/65">
          {BUSINESS.legalName} provides custom athletic apparel, training gear, digital plans, and baseball
          performance services. Quote-based — every order is built around your athlete, team, or training
          goals.
        </p>
      </div>

      <div className="md:col-span-3">
        <div className="eyebrow mb-4">Explore</div>
        <ul className="space-y-2 text-sm text-bone/75">
          <li><Link to="/shop" className="hover:text-accent">Shop / Quote Products</Link></li>
          <li><Link to="/services" className="hover:text-accent">Training Services</Link></li>
          <li><Link to="/plans" className="hover:text-accent">Custom Performance Plans</Link></li>
          <li><Link to="/about" className="hover:text-accent">About</Link></li>
          <li><Link to="/contact" className="hover:text-accent">Contact / Request Invoice</Link></li>
        </ul>
      </div>

      <div className="md:col-span-4">
        <div className="eyebrow mb-4">Contact</div>
        <ul className="space-y-2 text-sm text-bone/75">
          <li>
            <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-accent">
              {BUSINESS.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-accent">
              {BUSINESS.email}
            </a>
          </li>
          <li className="text-bone/65">{BUSINESS.location}</li>
        </ul>
        <Link to="/contact" className="btn-primary mt-6">
          Request Custom Quote
        </Link>
      </div>
    </div>

    <div className="border-t border-ink-700/60">
      <div className="container-x flex flex-col items-start justify-between gap-3 py-5 text-[11px] uppercase tracking-ultra text-bone/45 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.</span>
        <span>Quote-based · Invoice-built · Perrysburg, OH</span>
      </div>
    </div>
  </footer>
);

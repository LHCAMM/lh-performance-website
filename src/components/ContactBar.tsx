import { BUSINESS } from '../data/business';

export const ContactBar = () => (
  <div className="border-b border-ink-700/60 bg-ink-900/80">
    <div className="container-x flex h-9 items-center justify-between text-[11px] uppercase tracking-ultra text-bone/60">
      <span className="hidden sm:inline">Quote-based performance store · Built to order</span>
      <span className="sm:hidden">Built to order</span>
      <div className="flex items-center gap-5">
        <a className="hover:text-accent" href={`tel:${BUSINESS.phoneE164}`}>
          {BUSINESS.phone}
        </a>
        <a className="hidden hover:text-accent md:inline" href={`mailto:${BUSINESS.email}`}>
          {BUSINESS.email}
        </a>
      </div>
    </div>
  </div>
);

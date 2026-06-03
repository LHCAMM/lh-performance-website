import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/services', label: 'Training' },
  { to: '/plans', label: 'Plans' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header = () => {
  const { count, setDrawerOpen } = useQuote();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur transition-colors ${
        scrolled ? 'border-ink-700/80 bg-ink-950/85' : 'border-transparent bg-ink-950/60'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label="LH Performance home">
          <img
            src="/assets/logo.png"
            alt="LH Performance"
            className="h-9 w-9 rounded-sm object-contain ring-1 ring-ink-600/60 md:h-11 md:w-11"
          />
          <div className="leading-none">
            <div className="font-display text-xl tracking-wide text-bone md:text-2xl">LH PERFORMANCE</div>
            <div className="text-[10px] uppercase tracking-ultra text-bone/50">Built to Order</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link text-[12px] font-semibold uppercase tracking-ultra ${
                  isActive ? 'text-bone' : 'text-bone/65 hover:text-bone'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="btn-outline hidden md:inline-flex"
            aria-label="Open quote builder"
          >
            <span>Quote</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center bg-accent px-1.5 text-[10px] font-bold text-ink-950">
              {count}
            </span>
          </button>
          <Link to="/contact" className="btn-primary hidden lg:inline-flex">
            Request Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-ink-600/60 text-bone lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
              {open ? (
                <path d="M1 1l16 12M17 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
              ) : (
                <>
                  <path d="M1 1h16M1 7h16M1 13h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-700/80 bg-ink-950 lg:hidden">
          <div className="container-x flex flex-col py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `border-b border-ink-700/50 py-3 text-sm font-semibold uppercase tracking-ultra ${
                    isActive ? 'text-accent' : 'text-bone/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setDrawerOpen(true);
                }}
                className="btn-outline w-full"
              >
                Quote Builder ({count})
              </button>
              <Link to="/contact" className="btn-primary w-full">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

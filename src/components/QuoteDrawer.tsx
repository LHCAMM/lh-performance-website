import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';
import { BUSINESS } from '../data/business';
import { buildMailto } from '../lib/mailto';

export const QuoteDrawer = () => {
  const { drawerOpen, setDrawerOpen, items, updateQuantity, remove, clear } = useQuote();
  const navigate = useNavigate();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);

  const mailto = buildMailto({
    to: BUSINESS.email,
    subject: 'LH Performance — Quote Request',
    body: [
      'Hello LH Performance,',
      '',
      'I would like a custom quote / invoice for the following:',
      '',
      ...items.map((i) => `• ${i.name} — Qty ${i.quantity}${i.notes ? ` — ${i.notes}` : ''}`),
      '',
      'Sizes / colors / customization:',
      '',
      'Preferred contact method:',
      '',
      'Thank you.',
    ].join('\n'),
  });

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-black/70 transition-opacity ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-ink-700/60 bg-ink-900 transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Quote builder"
        aria-hidden={!drawerOpen}
      >
        <div className="flex items-center justify-between border-b border-ink-700/60 px-5 py-5">
          <div>
            <div className="eyebrow">Quote Builder</div>
            <div className="font-display text-2xl tracking-wide">Your Custom Order</div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="text-bone/60 hover:text-bone"
            aria-label="Close quote builder"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-sm text-bone/55">
              <div className="font-display text-3xl tracking-wide text-bone">No items yet</div>
              <p className="mt-3 max-w-xs">
                Add apparel, gear, or training services from the Shop and Training pages to build your custom
                quote request.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/shop');
                }}
                className="btn-primary mt-6"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-start gap-3 border border-ink-700/60 bg-ink-950/60 p-3"
                >
                  <div className="flex-1">
                    <div className="font-display text-lg leading-tight tracking-wide">{item.name}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-ultra text-bone/45">
                      Custom invoice
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <label className="text-[11px] uppercase tracking-ultra text-bone/55" htmlFor={`qty-${item.slug}`}>
                        Qty
                      </label>
                      <input
                        id={`qty-${item.slug}`}
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.slug, Number(e.target.value) || 1)}
                        className="w-20 border border-ink-600 bg-ink-900 px-2 py-1 text-sm text-bone focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.slug)}
                    className="text-[11px] uppercase tracking-ultra text-bone/45 hover:text-accent"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ink-700/60 px-5 py-5">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-ultra text-bone/55">
              <span>Total items</span>
              <span className="text-bone">{items.reduce((s, i) => s + i.quantity, 0)}</span>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/contact');
                }}
                className="btn-primary w-full"
              >
                Continue to Request Invoice
              </button>
              <a href={mailto} className="btn-outline w-full">
                Email Quote Request
              </a>
              <button type="button" onClick={clear} className="btn-ghost w-full">
                Clear Quote
              </button>
            </div>
            <p className="mt-3 text-center text-[11px] uppercase tracking-ultra text-bone/40">
              No checkout · Custom invoice only
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

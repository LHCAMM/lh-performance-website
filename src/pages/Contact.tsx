import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, getProductBySlug } from '../data/products';
import { BUSINESS } from '../data/business';
import { useQuote } from '../context/QuoteContext';
import { buildMailto } from '../lib/mailto';

interface FormState {
  name: string;
  phone: string;
  email: string;
  itemSlug: string;
  quantity: string;
  sizes: string;
  athleteGoals: string;
  notes: string;
  preferredContact: 'Email' | 'Phone' | 'Text';
}

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  itemSlug: '',
  quantity: '1',
  sizes: '',
  athleteGoals: '',
  notes: '',
  preferredContact: 'Email',
};

const Contact = () => {
  const [params] = useSearchParams();
  const { items, clear } = useQuote();
  const [form, setForm] = useState<FormState>(initial);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const slug = params.get('item');
    if (slug && getProductBySlug(slug)) {
      setForm((f) => ({ ...f, itemSlug: slug }));
    }
  }, [params]);

  const selectedItem = form.itemSlug ? getProductBySlug(form.itemSlug) : undefined;

  const summary = useMemo(() => {
    const lines: string[] = [];
    lines.push('LH PERFORMANCE — CUSTOM QUOTE REQUEST');
    lines.push('--------------------------------------');
    if (form.name) lines.push(`Name: ${form.name}`);
    if (form.phone) lines.push(`Phone: ${form.phone}`);
    if (form.email) lines.push(`Email: ${form.email}`);
    lines.push(`Preferred contact: ${form.preferredContact}`);
    lines.push('');
    if (selectedItem) {
      lines.push(`Primary interest: ${selectedItem.name}`);
      lines.push(`Quantity: ${form.quantity}`);
    } else if (form.quantity && form.quantity !== '1') {
      lines.push(`Quantity: ${form.quantity}`);
    }
    if (items.length > 0) {
      lines.push('');
      lines.push('Quote builder items:');
      for (const i of items) lines.push(`• ${i.name} — Qty ${i.quantity}`);
    }
    if (form.sizes) {
      lines.push('');
      lines.push(`Sizes / colors / customization:\n${form.sizes}`);
    }
    if (form.athleteGoals) {
      lines.push('');
      lines.push(`Athlete goals:\n${form.athleteGoals}`);
    }
    if (form.notes) {
      lines.push('');
      lines.push(`Notes:\n${form.notes}`);
    }
    lines.push('');
    lines.push('Sent from lhperformancetraining.com quote form.');
    return lines.join('\n');
  }, [form, items, selectedItem]);

  const mailto = buildMailto({
    to: BUSINESS.email,
    subject: `LH Performance — Quote Request${selectedItem ? ` — ${selectedItem.shortName}` : ''}`,
    body: summary,
  });

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <section className="border-b border-ink-700/60 bg-grid-fade">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="eyebrow">Contact · Request Invoice</div>
            <h1 className="display-1 mt-4 text-bone">
              REQUEST YOUR
              <br />
              CUSTOM INVOICE.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/70">
              Send the details. We'll build the invoice. Most LH Performance items are customized by
              quantity, size, color, package type, or athlete needs — fill the form below or reach out
              directly.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="grid gap-3">
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="flex items-center justify-between border border-ink-700/60 bg-ink-900/60 p-5 hover:border-accent/60"
              >
                <div>
                  <div className="eyebrow">Call</div>
                  <div className="mt-1 font-display text-2xl tracking-wide">{BUSINESS.phone}</div>
                </div>
                <span aria-hidden className="text-accent">→</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center justify-between border border-ink-700/60 bg-ink-900/60 p-5 hover:border-accent/60"
              >
                <div>
                  <div className="eyebrow">Email</div>
                  <div className="mt-1 break-all font-display text-lg tracking-wide">{BUSINESS.email}</div>
                </div>
                <span aria-hidden className="text-accent">→</span>
              </a>
              <div className="border border-ink-700/60 bg-ink-900/60 p-5">
                <div className="eyebrow">Location</div>
                <div className="mt-1 font-display text-2xl tracking-wide">{BUSINESS.location}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-20 md:grid-cols-12">
        <form
          className="md:col-span-7"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div className="border border-ink-700/60 bg-ink-900/40 p-6 md:p-8">
            <div className="eyebrow">Quote Request Form</div>
            <h2 className="display-2 mt-3 text-bone">Tell us what to build.</h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" id="name" required>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  className={inputCls}
                  placeholder="Your name"
                />
              </Field>
              <Field label="Phone" id="phone">
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  className={inputCls}
                  placeholder="419-000-0000"
                />
              </Field>
              <Field label="Email" id="email" required>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange('email')}
                  className={inputCls}
                  placeholder="you@example.com"
                />
              </Field>
              <Field label="Preferred contact method" id="contact">
                <select
                  id="contact"
                  value={form.preferredContact}
                  onChange={handleChange('preferredContact')}
                  className={inputCls}
                >
                  <option>Email</option>
                  <option>Phone</option>
                  <option>Text</option>
                </select>
              </Field>
              <Field label="Product / service" id="item">
                <select id="item" value={form.itemSlug} onChange={handleChange('itemSlug')} className={inputCls}>
                  <option value="">Select an option</option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Quantity" id="qty">
                <input
                  id="qty"
                  type="number"
                  min={1}
                  value={form.quantity}
                  onChange={handleChange('quantity')}
                  className={inputCls}
                />
              </Field>
              <Field label="Sizes / colors / customization (apparel)" id="sizes" className="sm:col-span-2">
                <textarea
                  id="sizes"
                  rows={3}
                  value={form.sizes}
                  onChange={handleChange('sizes')}
                  className={inputCls}
                  placeholder="e.g. 12× M, 8× L, 4× XL — black tee, embroidered LH on left chest"
                />
              </Field>
              <Field label="Athlete goals (training services)" id="goals" className="sm:col-span-2">
                <textarea
                  id="goals"
                  rows={3}
                  value={form.athleteGoals}
                  onChange={handleChange('athleteGoals')}
                  className={inputCls}
                  placeholder="e.g. 16U baseball — improving exit velo, mound velo, and off-season strength"
                />
              </Field>
              <Field label="Custom notes" id="notes" className="sm:col-span-2">
                <textarea
                  id="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleChange('notes')}
                  className={inputCls}
                  placeholder="Anything else we should know about the order or athlete"
                />
              </Field>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="submit" className="btn-primary">
                Send Quote Request
              </button>
              <button type="button" onClick={onCopy} className="btn-outline">
                {copied ? 'Copied ✓' : 'Copy Quote Summary'}
              </button>
              {items.length > 0 && (
                <button type="button" onClick={clear} className="btn-ghost">
                  Clear quote builder ({items.length})
                </button>
              )}
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-ultra text-bone/45">
              Submitting opens your email client pre-filled to {BUSINESS.email}.
            </p>
          </div>
        </form>

        <aside className="md:col-span-5">
          <div className="sticky top-24 border border-ink-700/60 bg-ink-900/60 p-6">
            <div className="flex items-center justify-between">
              <div className="eyebrow">Quote Summary</div>
              <span className="text-[10px] uppercase tracking-ultra text-bone/40">Preview</span>
            </div>
            <pre className="mt-4 max-h-[480px] overflow-auto whitespace-pre-wrap text-[12px] leading-relaxed text-bone/75">
{summary}
            </pre>
            <div className="mt-5 flex flex-col gap-2">
              <a href={mailto} className="btn-primary w-full">
                Email This Summary
              </a>
              <button type="button" onClick={onCopy} className="btn-outline w-full">
                {copied ? 'Copied ✓' : 'Copy to Clipboard'}
              </button>
            </div>
            <p className="mt-3 text-center text-[11px] uppercase tracking-ultra text-bone/40">
              No checkout · Custom invoice only
            </p>
          </div>
        </aside>
      </section>
    </>
  );
};

const inputCls =
  'w-full border border-ink-600 bg-ink-950 px-3 py-3 text-sm text-bone placeholder:text-bone/35 focus:border-accent focus:outline-none';

const Field = ({
  label,
  id,
  children,
  required,
  className,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) => (
  <div className={className}>
    <label htmlFor={id} className="mb-2 block text-[11px] font-semibold uppercase tracking-ultra text-bone/65">
      {label} {required && <span className="text-accent">*</span>}
    </label>
    {children}
  </div>
);

export default Contact;

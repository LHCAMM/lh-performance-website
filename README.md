# LH Performance Website

Premium, quote-based performance store for **LH PERFORMANCE LLC** — Perrysburg, Ohio.
Custom athletic apparel, training gear, digital plans, and baseball performance services.

This is **not** a checkout store. Customers browse, build a quote, and request a custom invoice
by phone, text, or email.

- **Phone:** 419-356-1876
- **Email:** lhperformance@lhperformancetraining.com
- **Location:** Perrysburg, Ohio

---

## Tech stack

- [Vite](https://vitejs.dev/) — dev server / bundler
- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) — design system
- [React Router 6](https://reactrouter.com/) — multi-page routing
- LocalStorage-backed quote builder (no backend required)
- Static deploy — ships clean on [Vercel](https://vercel.com/)

## Project structure

```
lh-performance-website/
├── public/
│   └── assets/
│       └── logo.png            # Brand mark — used in header, hero, footer
├── src/
│   ├── components/             # Header, Footer, ProductCard, QuoteDrawer, mockups…
│   ├── context/QuoteContext.tsx  # Quote-builder state (localStorage persisted)
│   ├── data/
│   │   ├── business.ts         # Phone / email / location / brand strings
│   │   └── products.ts         # 15 products & services, no fixed prices
│   ├── lib/mailto.ts           # mailto: link builder for quote requests
│   ├── pages/                  # Home, Shop, Services, Plans, About, Contact, NotFound
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── vercel.json                 # SPA rewrites for Vercel
└── tsconfig*.json
```

## Pages

- `/` — Home (hero, feature cards, quote explainer, featured products, contact CTA)
- `/shop` — All 11 apparel + gear products with category filter
- `/services` — Baseball Performance Session & 4-Week Athlete Program
- `/plans` — Custom Performance Plan & Training Guide PDFs
- `/about` — Brand & operation overview
- `/contact` — Quote request form with live summary, mailto + copy-to-clipboard

## Local dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build → ./dist
npm run preview   # preview the production build locally
```

## Deploy to Vercel

### Option A — connect GitHub (recommended)

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the repository.
3. Vercel auto-detects Vite. Confirm settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Install command:** `npm install`
4. Click **Deploy**.

The included `vercel.json` adds SPA rewrites so deep-links like `/shop` and `/contact`
resolve to `index.html`.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel        # follow prompts
vercel --prod # promote to production
```

## Replacing the logo

Drop a new file into `public/assets/logo.png`. The header, hero, footer, and About page all
reference that single path — no further code changes needed.

## Editing products

All 15 products & services live in [`src/data/products.ts`](./src/data/products.ts).
Each entry controls the name, tagline, description, customization options, and SVG mockup
kind rendered on the card. Pricing is intentionally absent — every order is quote-based.

## License

Proprietary — © LH PERFORMANCE LLC.

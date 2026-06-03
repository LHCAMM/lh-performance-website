const words = [
  'BUILT TO ORDER',
  'CUSTOM INVOICE',
  'PERRYSBURG · OHIO',
  'TEAM APPAREL',
  'ATHLETE TRAINING',
  'BASEBALL PERFORMANCE',
  'QUOTE-BASED',
];

export const Marquee = () => (
  <div className="overflow-hidden border-y border-ink-700/60 bg-ink-900/40 py-4">
    <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-2xl tracking-ultra text-bone/65 md:text-3xl">
      {[...words, ...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-12">
          {w}
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
        </span>
      ))}
    </div>
  </div>
);

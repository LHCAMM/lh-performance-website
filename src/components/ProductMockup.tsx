import { Product } from '../data/products';

/**
 * Stylized SVG product mockups. The goal is a clean, premium silhouette
 * over a soft studio gradient — readable at any card size, brand-consistent,
 * and intentionally graphic rather than photo-realistic.
 */
const Studio = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 400 400" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="studio" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#26262a" />
        <stop offset="60%" stopColor="#121214" />
        <stop offset="100%" stopColor="#0a0a0a" />
      </radialGradient>
      <linearGradient id="fabric" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1f1f22" />
        <stop offset="100%" stopColor="#0d0d10" />
      </linearGradient>
      <linearGradient id="fabricLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3a3a40" />
        <stop offset="100%" stopColor="#1a1a1d" />
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e7ff5a" />
        <stop offset="100%" stopColor="#c8de3a" />
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
    <rect width="400" height="400" fill="url(#studio)" />
    {/* floor shadow */}
    <ellipse cx="200" cy="355" rx="140" ry="14" fill="#000" opacity="0.55" filter="url(#soft)" />
    {children}
    {/* Brand monogram bottom-right */}
    <g opacity="0.55">
      <text
        x="370"
        y="382"
        textAnchor="end"
        fontFamily="'Bebas Neue', Impact, sans-serif"
        fontSize="14"
        letterSpacing="3"
        fill="#e7ff5a"
      >
        LH PERFORMANCE
      </text>
    </g>
  </svg>
);

const LHMark = ({ x, y, scale = 1, color = '#e7ff5a' }: { x: number; y: number; scale?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <text
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="22"
      letterSpacing="2"
      fill={color}
      textAnchor="middle"
    >
      LH
    </text>
  </g>
);

const Tee = () => (
  <Studio>
    <path
      d="M120 110 L160 95 Q200 130 240 95 L280 110 L320 150 L290 175 L275 165 L275 320 L125 320 L125 165 L110 175 L80 150 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    <path d="M160 95 Q200 130 240 95" fill="none" stroke="#2a2a2e" strokeWidth="1.2" />
    <LHMark x={200} y={210} scale={1.6} />
  </Studio>
);

const Shorts = () => (
  <Studio>
    <path
      d="M125 115 L275 115 L290 200 L260 320 L215 320 L200 210 L185 320 L140 320 L110 200 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    <line x1="200" y1="115" x2="200" y2="210" stroke="#2a2a2e" strokeWidth="1.2" />
    <rect x="120" y="118" width="160" height="6" fill="#0a0a0a" opacity="0.6" />
    <LHMark x={155} y={250} scale={1.1} />
  </Studio>
);

const Hoodie = () => (
  <Studio>
    <path
      d="M115 130 L160 110 Q200 90 240 110 L285 130 L325 170 L295 200 L285 190 L285 330 L115 330 L115 190 L105 200 L75 170 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    {/* Hood */}
    <path
      d="M160 110 Q200 78 240 110 Q220 130 200 130 Q180 130 160 110 Z"
      fill="url(#fabricLight)"
      stroke="#2a2a2e"
      strokeWidth="1"
    />
    {/* Pocket */}
    <path d="M150 245 L250 245 L240 285 L160 285 Z" fill="#0d0d10" stroke="#2a2a2e" strokeWidth="1" />
    {/* Strings */}
    <line x1="190" y1="125" x2="188" y2="160" stroke="#3a3a3a" strokeWidth="1.5" />
    <line x1="210" y1="125" x2="212" y2="160" stroke="#3a3a3a" strokeWidth="1.5" />
    <LHMark x={200} y={215} scale={1.4} />
  </Studio>
);

const Hat = () => (
  <Studio>
    {/* Cap crown */}
    <path
      d="M120 220 Q200 110 280 220 L260 240 L140 240 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    {/* Brim */}
    <path d="M95 240 Q200 280 305 240 L305 255 Q200 295 95 255 Z" fill="#0d0d10" stroke="#2a2a2e" strokeWidth="1.2" />
    <LHMark x={200} y={195} scale={1.2} />
  </Studio>
);

const Straps = () => (
  <Studio>
    <g stroke="#2a2a2e" strokeWidth="1">
      <path d="M140 120 L260 120 L255 175 L260 230 L255 290 L260 335 L140 335 L145 290 L140 230 L145 175 Z" fill="url(#fabric)" />
      <rect x="170" y="190" width="60" height="14" fill="#0a0a0a" />
      <rect x="170" y="240" width="60" height="14" fill="#0a0a0a" />
    </g>
    <LHMark x={200} y={145} scale={1.1} />
  </Studio>
);

const Wraps = () => (
  <Studio>
    <g>
      <path
        d="M130 150 Q120 200 140 240 Q160 280 200 295 Q240 280 260 240 Q280 200 270 150 Z"
        fill="url(#fabric)"
        stroke="#2a2a2e"
        strokeWidth="1.2"
      />
      <path d="M135 175 L265 175" stroke="#0a0a0a" strokeWidth="3" />
      <path d="M138 205 L262 205" stroke="#0a0a0a" strokeWidth="3" />
      <path d="M145 240 L255 240" stroke="#0a0a0a" strokeWidth="3" />
      <rect x="180" y="280" width="40" height="40" fill="#0d0d10" stroke="#2a2a2e" />
    </g>
    <LHMark x={200} y={185} scale={1} />
  </Studio>
);

const Bands = () => (
  <Studio>
    <g stroke="#2a2a2e" strokeWidth="1">
      <ellipse cx="200" cy="160" rx="115" ry="18" fill="url(#fabricLight)" />
      <ellipse cx="200" cy="200" rx="115" ry="18" fill="url(#fabric)" />
      <ellipse cx="200" cy="240" rx="115" ry="18" fill="url(#fabricLight)" />
      <ellipse cx="200" cy="280" rx="115" ry="18" fill="url(#fabric)" />
    </g>
    <LHMark x={200} y={205} scale={0.9} />
  </Studio>
);

const Shaker = () => (
  <Studio>
    <path
      d="M150 110 L250 110 L250 130 L260 145 L260 320 Q200 340 140 320 L140 145 L150 130 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    <rect x="140" y="200" width="120" height="3" fill="#0a0a0a" />
    <rect x="140" y="240" width="120" height="3" fill="#0a0a0a" />
    <rect x="140" y="280" width="120" height="3" fill="#0a0a0a" />
    <LHMark x={200} y={180} scale={1.4} />
  </Studio>
);

const Towel = () => (
  <Studio>
    <rect x="100" y="120" width="200" height="220" rx="4" fill="url(#fabric)" stroke="#2a2a2e" />
    <rect x="100" y="130" width="200" height="6" fill="#0a0a0a" />
    <rect x="100" y="324" width="200" height="6" fill="#0a0a0a" />
    <LHMark x={200} y={235} scale={1.5} />
  </Studio>
);

const Bag = () => (
  <Studio>
    <path
      d="M130 150 Q200 130 270 150 L295 320 Q200 345 105 320 Z"
      fill="url(#fabric)"
      stroke="#2a2a2e"
      strokeWidth="1.2"
    />
    {/* Straps */}
    <path d="M130 150 Q200 80 270 150" fill="none" stroke="#3a3a3a" strokeWidth="2" />
    <rect x="180" y="240" width="40" height="50" fill="#0d0d10" stroke="#2a2a2e" />
    <LHMark x={200} y={210} scale={1.2} />
  </Studio>
);

const Slides = () => (
  <Studio>
    <g>
      <ellipse cx="200" cy="295" rx="120" ry="18" fill="#0d0d10" />
      <path
        d="M90 240 Q90 200 130 195 L270 195 Q310 200 310 240 L300 280 L100 280 Z"
        fill="url(#fabric)"
        stroke="#2a2a2e"
      />
      <path
        d="M130 195 Q160 165 200 165 Q240 165 270 195"
        fill="url(#fabricLight)"
        stroke="#2a2a2e"
        strokeWidth="1.2"
      />
    </g>
    <LHMark x={200} y={195} scale={1} />
  </Studio>
);

const Guide = () => (
  <Studio>
    <rect x="120" y="110" width="160" height="220" fill="url(#fabric)" stroke="#2a2a2e" />
    <rect x="120" y="110" width="6" height="220" fill="#e7ff5a" />
    <text
      x="200"
      y="200"
      textAnchor="middle"
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="42"
      letterSpacing="3"
      fill="#f4f4f1"
    >
      TRAINING
    </text>
    <text
      x="200"
      y="240"
      textAnchor="middle"
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="42"
      letterSpacing="3"
      fill="#e7ff5a"
    >
      GUIDE
    </text>
    <text
      x="200"
      y="295"
      textAnchor="middle"
      fontFamily="Inter, sans-serif"
      fontSize="10"
      letterSpacing="4"
      fill="#9a9a9a"
    >
      LH PERFORMANCE / PDF
    </text>
  </Studio>
);

const Plan = () => (
  <Studio>
    <rect x="110" y="100" width="180" height="240" fill="url(#fabricLight)" stroke="#2a2a2e" />
    <rect x="125" y="115" width="150" height="6" fill="#e7ff5a" />
    <g fill="#9a9a9a" fontFamily="Inter, sans-serif" fontSize="9">
      <rect x="125" y="135" width="150" height="3" fill="#3a3a3a" />
      <rect x="125" y="148" width="120" height="3" fill="#3a3a3a" />
      <rect x="125" y="161" width="140" height="3" fill="#3a3a3a" />
      <rect x="125" y="180" width="150" height="3" fill="#3a3a3a" />
      <rect x="125" y="193" width="110" height="3" fill="#3a3a3a" />
      <rect x="125" y="206" width="135" height="3" fill="#3a3a3a" />
      <rect x="125" y="225" width="150" height="3" fill="#3a3a3a" />
      <rect x="125" y="238" width="125" height="3" fill="#3a3a3a" />
    </g>
    <text
      x="200"
      y="315"
      textAnchor="middle"
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="16"
      letterSpacing="3"
      fill="#e7ff5a"
    >
      CUSTOM PERFORMANCE PLAN
    </text>
  </Studio>
);

const Baseball = () => (
  <Studio>
    <circle cx="200" cy="215" r="95" fill="url(#fabricLight)" stroke="#2a2a2e" />
    <path d="M120 215 Q200 165 280 215" fill="none" stroke="#e7ff5a" strokeWidth="2" strokeDasharray="6 4" />
    <path d="M120 215 Q200 265 280 215" fill="none" stroke="#e7ff5a" strokeWidth="2" strokeDasharray="6 4" />
    <text
      x="200"
      y="220"
      textAnchor="middle"
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="26"
      letterSpacing="3"
      fill="#050505"
    >
      LH
    </text>
  </Studio>
);

const Program = () => (
  <Studio>
    {/* 4 week blocks */}
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${100 + i * 55} 140)`}>
          <rect width="40" height="180" fill={i === 3 ? '#e7ff5a' : '#1a1a1d'} stroke="#2a2a2e" />
          <text
            x="20"
            y="105"
            textAnchor="middle"
            fontFamily="'Bebas Neue', Impact, sans-serif"
            fontSize="18"
            fill={i === 3 ? '#050505' : '#9a9a9a'}
          >
            WK{i + 1}
          </text>
        </g>
      ))}
    </g>
    <text
      x="200"
      y="345"
      textAnchor="middle"
      fontFamily="'Bebas Neue', Impact, sans-serif"
      fontSize="18"
      letterSpacing="3"
      fill="#e7ff5a"
    >
      4-WEEK ATHLETE PROGRAM
    </text>
  </Studio>
);

const renderers: Record<Product['mockup'], () => JSX.Element> = {
  tee: Tee,
  shorts: Shorts,
  hoodie: Hoodie,
  hat: Hat,
  straps: Straps,
  wraps: Wraps,
  bands: Bands,
  shaker: Shaker,
  towel: Towel,
  bag: Bag,
  slides: Slides,
  guide: Guide,
  plan: Plan,
  baseball: Baseball,
  program: Program,
};

export const ProductMockup = ({ kind }: { kind: Product['mockup'] }) => {
  const Render = renderers[kind];
  return <Render />;
};

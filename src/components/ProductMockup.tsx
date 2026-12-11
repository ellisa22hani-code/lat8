// Pure CSS/SVG product mockup used in the hero. No binary asset, so the
// static export stays tiny and the page works offline. The "ceramic" is
// built from layered gradients and a gentle float animation (disabled
// when prefers-reduced-motion is set, handled via the globals.css rule).
export function ProductMockup() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="hero-mockup-float relative aspect-square">
        {/* soft shadow */}
        <div
          className="absolute left-1/2 bottom-2 h-6 w-3/4 -translate-x-1/2 rounded-full blur-2xl opacity-40 bg-ink/40"
          aria-hidden="true"
        />
        {/* ceramic vessel — stylized mug */}
        <svg
          viewBox="0 0 240 240"
          className="relative w-full h-full drop-shadow-xl"
          role="img"
          aria-label="Handmade ceramic mug with an oat glaze and terracotta rim"
        >
          <defs>
            <radialGradient id="mugBody" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#FBF7F0" />
              <stop offset="45%" stopColor="#F4EDE0" />
              <stop offset="80%" stopColor="#E0D3BC" />
              <stop offset="100%" stopColor="#8B865C" />
            </radialGradient>
            <linearGradient id="mugRim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E08A6F" />
              <stop offset="100%" stopColor="#D87355" />
            </linearGradient>
            <radialGradient id="mugInner" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#3A4763" />
              <stop offset="100%" stopColor="#0F1B36" />
            </radialGradient>
          </defs>

          {/* body */}
          <path
            d="M58 70 Q58 60 72 60 L150 60 Q164 60 164 70 L158 190 Q157 200 147 200 L75 200 Q65 200 64 190 Z"
            fill="url(#mugBody)"
            stroke="#565237"
            strokeWidth="1.5"
            strokeOpacity="0.25"
          />
          {/* rim */}
          <ellipse cx="111" cy="60" rx="53" ry="10" fill="url(#mugRim)" />
          {/* inner */}
          <ellipse cx="111" cy="60" rx="47" ry="7.5" fill="url(#mugInner)" />
          {/* speckles */}
          <g fill="#565237" opacity="0.35">
            <circle cx="78" cy="100" r="1.2" />
            <circle cx="120" cy="115" r="1" />
            <circle cx="100" cy="140" r="1.4" />
            <circle cx="138" cy="160" r="1" />
            <circle cx="82" cy="170" r="1.1" />
            <circle cx="135" cy="110" r="0.9" />
            <circle cx="95" cy="180" r="1" />
          </g>
          {/* handle */}
          <path
            d="M164 95 Q200 100 200 135 Q200 170 164 175"
            fill="none"
            stroke="#E0D3BC"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M164 95 Q200 100 200 135 Q200 170 164 175"
            fill="none"
            stroke="#565237"
            strokeWidth="1.2"
            strokeOpacity="0.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* floating spec badges */}
      <div className="hero-mockup-float-slow absolute -left-3 top-10 rounded-full bg-cream-50 border border-olive/20 px-3 py-1.5 text-xs font-medium text-ink shadow-md hidden sm:block">
        Stoneware · cone 6
      </div>
      <div className="hero-mockup-float-slow absolute -right-2 bottom-16 rounded-full bg-cream-50 border border-olive/20 px-3 py-1.5 text-xs font-medium text-ink shadow-md hidden sm:block">
        Hand-thrown · 10oz
      </div>
    </div>
  );
}

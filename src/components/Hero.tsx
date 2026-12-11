'use client';

import dynamic from 'next/dynamic';
import { Button } from './ui/Button';
import { ProductMockup } from './ProductMockup';

// Three.js hero canvas — client-only. ssr:false so the static export
// never tries to render it server-side.
const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <HeroCanvas />
      <div className="relative mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-olive/5 px-3 py-1 text-xs font-medium text-olive-700">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              New batch · speckled mugs just restocked
            </span>
            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
              Ceramics made by hand,{' '}
              <span className="text-terracotta">meant to be held.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-ink/80 leading-relaxed">
              Wheel-thrown stoneware fired in our studio in Asheville.
              Small batches, slow craft, pieces that earn their place
              on your table.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/#shop" size="lg">Shop the collection</Button>
              <Button href="/#story" variant="ghost" size="lg">
                Read our story
              </Button>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <Stat label="Pieces / batch" value="≤ 40" />
              <Stat label="Firing temp" value="Cone 6" />
              <Stat label="Studio" value="Asheville" />
            </dl>
          </div>

          <div className="lg:col-span-6 animate-fade-in">
            <ProductMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-ink/50">{label}</dt>
      <dd className="mt-1 font-serif text-lg text-ink">{value}</dd>
    </div>
  );
}

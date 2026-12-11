const FEATURES = [
  {
    title: 'Wheel-thrown, not mass-made',
    body: 'Every piece is shaped by hand on the wheel. The slight variations — a tilted rim, a thicker handle — are the maker’s signature, not a defect.',
    icon: (
      <path d="M12 2v6m0 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 8v12" />
    ),
  },
  {
    title: 'Lead-free, food-safe glazes',
    body: 'Stoneware fired to cone 6 with lead-free, food-safe glazes. Dishwasher and microwave safe. Tested for thermal shock resistance.',
    icon: <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Z" />,
  },
  {
    title: 'Small-batch & sustainable',
    body: 'We make in batches of forty or fewer. Local clay, electric kiln, recycled-paper shipping. No warehouses, no dead stock.',
    icon: <path d="M12 2C7 6 5 10 5 14a7 7 0 0 0 14 0c0-4-2-8-7-12Z" />,
  },
] as const;

export function Features() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-terracotta font-medium">
            Why Terra &amp; Knot
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
            Three things we will not compromise on.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <article
              key={f.title}
              className="group rounded-2xl border border-olive/15 bg-cream-50 p-6 hover:border-olive/30 hover:shadow-md transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-olive/10 text-olive-700">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-5 font-serif text-xl text-ink">{f.title}</h3>
              <p className="mt-2 text-sm text-ink/70 leading-relaxed">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

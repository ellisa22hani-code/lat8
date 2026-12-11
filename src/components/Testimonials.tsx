import { TESTIMONIALS } from '@/lib/seed';

export function Testimonials() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-terracotta font-medium">
            From the table
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
            What people say about their pieces.
          </h2>
          <p className="mt-3 text-sm text-ink/60">
            Demonstration content — these are sample testimonials, not verified reviews.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="flex flex-col rounded-2xl border border-olive/15 bg-cream-50 p-6"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                className="text-terracotta/60"
                aria-hidden="true"
              >
                <path
                  d="M7 11h-2.5a2.5 2.5 0 0 1 0-5h.5v-1h-.5a4.5 4.5 0 1 0 0 9h2.5v-3Zm10 0h-2.5a2.5 2.5 0 0 1 0-5h.5v-1h-.5a4.5 4.5 0 1 0 0 9h2.5v-3Z"
                  fill="currentColor"
                />
              </svg>
              <blockquote className="mt-4 flex-1">
                <p className="font-serif text-lg text-ink leading-relaxed">
                  “{t.quote}”
                </p>
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-olive/10">
                <p className="font-medium text-ink">{t.name}</p>
                <p className="text-sm text-ink/60">
                  {t.role} · {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-xs text-ink/50">
          These testimonials are illustrative and were written for this
          demonstration site. They do not represent verified customer reviews.
        </p>
      </div>
    </section>
  );
}

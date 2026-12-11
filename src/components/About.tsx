export function About() {
  return (
    <section id="story" className="bg-cream-50 border-y border-olive/10">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-widest text-terracotta font-medium">
              Our Story
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink leading-tight">
              A small studio, a single wheel, a slow kiln.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-ink/80 leading-relaxed">
            <p>
              Terra &amp; Knot began as a single pottery wheel in a converted
              garage in Asheville, North Carolina. Two makers, Iris and Sam,
              sharing one kiln and a stubborn belief that the things we use
              every day deserve to be made by hand.
            </p>
            <p>
              Every piece is thrown on the wheel — never slip-cast — then
              dried slowly, bisque-fired, glazed by hand, and fired again to
              cone 6 (about 2,232°F). The result is stoneware that is dense,
              durable, and quietly imperfect. No two pieces are identical,
              and that is the point.
            </p>
            <p>
              We work with local clay suppliers, fire in an electric kiln to
              keep emissions low, and ship in recycled paper. Small batches,
              no warehouses, no overproduction. When a piece sells out, we
              make more.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <Card title="Iris H." sub="Founder · Lead thrower" />
              <Card title="Sam K." sub="Founder · Glaze & kiln" />
              <Card title="Est. 2019" sub="Asheville, NC" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="rounded-xl border border-olive/15 bg-cream p-4">
      <p className="font-serif text-lg text-ink">{title}</p>
      <p className="text-xs text-ink/60 mt-0.5">{sub}</p>
    </div>
  );
}

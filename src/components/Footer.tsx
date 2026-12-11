import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <p className="font-serif text-2xl">
              Terra <span className="text-terracotta">&amp;</span> Knot
            </p>
            <p className="mt-3 max-w-sm text-sm text-cream/70 leading-relaxed">
              Wheel-thrown stoneware, made in small batches in Asheville, NC.
              For people who use the things they own.
            </p>
            <p className="mt-4 text-sm text-cream/60">
              142 Riverside Lane · Asheville, NC 28801
            </p>
            <p className="mt-1 text-sm text-cream/60">
              hello@terraandknot.studio · (828) 555-0142
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs uppercase tracking-widest text-cream/50">Shop</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/#shop" className="text-cream/80 hover:text-terracotta">All pieces</Link></li>
              <li><Link href="/#shop" className="text-cream/80 hover:text-terracotta">Mugs &amp; cups</Link></li>
              <li><Link href="/#shop" className="text-cream/80 hover:text-terracotta">Bowls &amp; plates</Link></li>
              <li><Link href="/#shop" className="text-cream/80 hover:text-terracotta">Vases</Link></li>
            </ul>
          </nav>

          <nav aria-label="Footer">
            <p className="text-xs uppercase tracking-widest text-cream/50">Studio</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/#story" className="text-cream/80 hover:text-terracotta">Our story</Link></li>
              <li><Link href="/#journal" className="text-cream/80 hover:text-terracotta">Journal</Link></li>
              <li><Link href="/admin" className="text-cream/80 hover:text-terracotta">Admin dashboard</Link></li>
              <li><a href="mailto:hello@terraandknot.studio" className="text-cream/80 hover:text-terracotta">Contact</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {year} Terra &amp; Knot Studio. All rights reserved.</p>
          <p>
            Made by hand in Asheville · Demonstration storefront
          </p>
        </div>
      </div>
    </footer>
  );
}

'use client';

import Link from 'next/link';
import { useProducts } from '@/hooks/useProducts';
import { useMicroblog } from '@/hooks/useMicroblog';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';

function formatRelative(ts: number): string {
  const diff = Date.now() - ts;
  const day = 86_400_000;
  if (diff < day) return 'today';
  if (diff < day * 2) return 'yesterday';
  if (diff < day * 7) return `${Math.floor(diff / day)} days ago`;
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function AdminHome() {
  const { products, loading: lp } = useProducts();
  const { posts, loading: lb } = useMicroblog();

  const inStock = products.filter((p) => p.inStock).length;
  const lowStock = products.length - inStock;
  const totalValue = products.reduce((s, p) => s + p.price, 0);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-ink">Overview</h1>
          <p className="mt-1 text-sm text-ink/60">
            A quick look at the shop and the journal.
          </p>
        </div>
        <div className="flex gap-2">
          <Button href="/admin/products" size="sm" variant="secondary">
            Manage products
          </Button>
          <Button href="/admin/microblog" size="sm">
            Write a post
          </Button>
        </div>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Products"
          value={lp ? '—' : String(products.length)}
          sub={`${inStock} in stock`}
        />
        <StatCard
          label="Sold out"
          value={lp ? '—' : String(lowStock)}
          sub="needs restock"
          tone="terracotta"
        />
        <StatCard
          label="Catalog value"
          value={lp ? '—' : `$${totalValue}`}
          sub="sum of list prices"
        />
        <StatCard
          label="Journal posts"
          value={lb ? '—' : String(posts.length)}
          sub="latest first"
        />
      </section>

      <section className="grid lg:grid-cols-2 gap-6">
        <Panel
          title="Recent products"
          action={<Link href="/admin/products" className="text-sm text-terracotta hover:text-terracotta-600">All →</Link>}
        >
          {lp ? (
            <div className="py-8 flex justify-center"><Spinner /></div>
          ) : (
            <ul className="divide-y divide-olive/10">
              {products.slice(0, 5).map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  <div
                    className="h-10 w-10 rounded-lg shrink-0 ring-1 ring-inset ring-ink/5"
                    style={{ backgroundImage: p.imageGradient }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{p.name}</p>
                    <p className="text-xs text-ink/60">{p.category} · {p.glaze}</p>
                  </div>
                  <span className="text-sm font-serif text-ink">${p.price}</span>
                  <Badge tone={p.inStock ? 'olive' : 'terracotta'}>
                    {p.inStock ? 'In stock' : 'Sold out'}
                  </Badge>
                </li>
              ))}
              {products.length === 0 && (
                <li className="py-6 text-sm text-ink/60">No products yet.</li>
              )}
            </ul>
          )}
        </Panel>

        <Panel
          title="Recent posts"
          action={<Link href="/admin/microblog" className="text-sm text-terracotta hover:text-terracotta-600">All →</Link>}
        >
          {lb ? (
            <div className="py-8 flex justify-center"><Spinner /></div>
          ) : (
            <ul className="divide-y divide-olive/10">
              {posts.slice(0, 5).map((post) => (
                <li key={post.id} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-medium text-ink">{post.title}</p>
                    <Badge tone="neutral">{post.tag}</Badge>
                  </div>
                  <p className="text-xs text-ink/60 mt-0.5">
                    {post.author} · {formatRelative(post.createdAt)}
                  </p>
                </li>
              ))}
              {posts.length === 0 && (
                <li className="py-6 text-sm text-ink/60">No posts yet.</li>
              )}
            </ul>
          )}
        </Panel>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  tone = 'ink',
}: {
  label: string;
  value: string;
  sub: string;
  tone?: 'ink' | 'terracotta';
}) {
  return (
    <div className="rounded-2xl border border-olive/15 bg-cream p-5">
      <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
      <p
        className={`mt-2 font-serif text-3xl ${tone === 'terracotta' ? 'text-terracotta' : 'text-ink'}`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-ink/60">{sub}</p>
    </div>
  );
}

function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-olive/15 bg-cream p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg text-ink">{title}</h2>
        {action}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

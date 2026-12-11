'use client';

import { useMemo, useState } from 'react';
import { Button } from './ui/Button';
import { ProductCard } from './ProductCard';
import { Spinner } from './ui/Spinner';
import { EmptyState } from './ui/EmptyState';
import { useProducts } from '@/hooks/useProducts';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/types';

type Filter = 'All' | ProductCategory;

export function ProductShowcase() {
  const { products, loading, error } = useProducts();
  const [filter, setFilter] = useState<Filter>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  const filters: Filter[] = ['All', ...PRODUCT_CATEGORIES];

  return (
    <section id="shop" className="bg-cream-50 border-y border-olive/10">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest text-terracotta font-medium">
              The Collection
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
              Pieces in the shop right now.
            </h2>
            <p className="mt-3 text-ink/70">
              Small batches mean things sell out and come back. If something
              you want is gone, it will return.
            </p>
          </div>
          <Button href="/admin/products" variant="ghost" size="sm">
            Manage products →
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-olive text-cream'
                  : 'bg-cream text-ink/70 border border-olive/20 hover:border-olive/40'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {error ? (
            <ErrorState message={error} />
          ) : loading ? (
            <div className="flex justify-center py-20">
              <Spinner className="h-8 w-8" />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No pieces in this category yet"
              description="Try another category, or add a new piece from the admin dashboard."
              action={
                <Button href="/admin/products" size="sm">
                  Go to product admin
                </Button>
              }
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-8 text-center">
      <p className="font-serif text-xl text-terracotta-700">Something went wrong</p>
      <p className="mt-2 text-sm text-ink/70">{message}</p>
    </div>
  );
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { KEYS, read, uid, write } from '@/lib/storage';
import { SEED_PRODUCTS } from '@/lib/seed';
import type { Product } from '@/lib/types';

export type ProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hydrate = useCallback(() => {
    try {
      const seeded = read<boolean>(KEYS.seeded, false);
      if (!seeded) {
        write(KEYS.products, SEED_PRODUCTS);
        write(KEYS.seeded, true);
      }
      const list = read<Product[]>(KEYS.products, SEED_PRODUCTS);
      setProducts(list.sort((a, b) => b.updatedAt - a.updatedAt));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    hydrate();
    const sync = () => hydrate();
    window.addEventListener('tnk:storage', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tnk:storage', sync);
      window.removeEventListener('storage', sync);
    };
  }, [hydrate]);

  const persist = useCallback((next: Product[]) => {
    write(KEYS.products, next);
    setProducts([...next].sort((a, b) => b.updatedAt - a.updatedAt));
  }, []);

  const create = useCallback(
    (input: ProductInput): Product => {
      const item: Product = {
        ...input,
        id: uid(),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      persist([...products, item]);
      return item;
    },
    [products, persist],
  );

  const update = useCallback(
    (id: string, patch: Partial<ProductInput>): Product | null => {
      let updated: Product | null = null;
      const next = products.map((p) => {
        if (p.id !== id) return p;
        updated = { ...p, ...patch, updatedAt: Date.now() };
        return updated;
      });
      if (!updated) return null;
      persist(next);
      return updated;
    },
    [products, persist],
  );

  const remove = useCallback(
    (id: string) => {
      persist(products.filter((p) => p.id !== id));
    },
    [products, persist],
  );

  const resetToSeed = useCallback(() => {
    persist(SEED_PRODUCTS);
    write(KEYS.seeded, true);
  }, [persist]);

  return {
    products,
    loading,
    error,
    create,
    update,
    remove,
    resetToSeed,
    refresh: hydrate,
  };
}

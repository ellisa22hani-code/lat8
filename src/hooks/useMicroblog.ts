'use client';

import { useCallback, useEffect, useState } from 'react';
import { KEYS, read, uid, write } from '@/lib/storage';
import { SEED_POSTS } from '@/lib/seed';
import type { MicroblogPost } from '@/lib/types';

export type PostInput = Omit<MicroblogPost, 'id' | 'createdAt' | 'updatedAt'>;

export function useMicroblog() {
  const [posts, setPosts] = useState<MicroblogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hydrate = useCallback(() => {
    try {
      const seeded = read<boolean>(KEYS.seeded, false);
      if (!seeded) {
        write(KEYS.posts, SEED_POSTS);
        write(KEYS.seeded, true);
      }
      const list = read<MicroblogPost[]>(KEYS.posts, SEED_POSTS);
      setPosts(list.sort((a, b) => b.createdAt - a.createdAt));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load posts');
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

  const persist = useCallback((next: MicroblogPost[]) => {
    write(KEYS.posts, next);
    setPosts([...next].sort((a, b) => b.createdAt - a.createdAt));
  }, []);

  const create = useCallback(
    (input: PostInput): MicroblogPost => {
      const item: MicroblogPost = {
        ...input,
        id: uid(),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      persist([...posts, item]);
      return item;
    },
    [posts, persist],
  );

  const update = useCallback(
    (id: string, patch: Partial<PostInput>): MicroblogPost | null => {
      let updated: MicroblogPost | null = null;
      const next = posts.map((p) => {
        if (p.id !== id) return p;
        updated = { ...p, ...patch, updatedAt: Date.now() };
        return updated;
      });
      if (!updated) return null;
      persist(next);
      return updated;
    },
    [posts, persist],
  );

  const remove = useCallback(
    (id: string) => {
      persist(posts.filter((p) => p.id !== id));
    },
    [posts, persist],
  );

  const resetToSeed = useCallback(() => {
    persist(SEED_POSTS);
    write(KEYS.seeded, true);
  }, [persist]);

  return {
    posts,
    loading,
    error,
    create,
    update,
    remove,
    resetToSeed,
    refresh: hydrate,
  };
}

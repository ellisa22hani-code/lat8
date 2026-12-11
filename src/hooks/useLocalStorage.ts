'use client';

import { useCallback, useEffect, useState } from 'react';
import { read, write } from '@/lib/storage';

// SSR-safe localStorage state that re-syncs when the same tab writes
// (via our custom tnk:storage event) and when another tab changes the
// value (via the native storage event).
export function useLocalStorage<T>(
  key: string,
  initial: T | (() => T),
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const compute = useCallback((): T => {
    const fallback = initial instanceof Function ? initial() : initial;
    return read<T>(key, fallback);
  }, [key, initial]);

  const [value, setValue] = useState<T>(compute);

  // Hydrate after mount to avoid SSR/client mismatch.
  useEffect(() => {
    setValue(compute());
  }, [compute]);

  useEffect(() => {
    const sync = () => setValue(compute());
    window.addEventListener('tnk:storage', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tnk:storage', sync);
      window.removeEventListener('storage', sync);
    };
  }, [compute]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = next instanceof Function ? (next as (p: T) => T)(prev) : next;
        write<T>(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    const fallback = initial instanceof Function ? initial() : initial;
    write<T>(key, fallback);
    setValue(fallback);
  }, [key, initial]);

  return [value, set, reset];
}

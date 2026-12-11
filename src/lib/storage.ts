// Tiny localStorage-backed data layer.
//
// All functions are SSR-safe: they no-op on the server and only touch
// `window.localStorage` on the client. This keeps Next.js static export
// happy (no server, no hydration mismatches).
//
// IMPORTANT: this is for demonstration only. localStorage is readable by
// any script on the same origin and must never hold secrets or serve as
// real authentication.

const PREFIX = 'tnk:'; // terra & knot

export function isClient(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function read<T>(key: string, fallback: T): T {
  if (!isClient()) return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function write<T>(key: string, value: T): void {
  if (!isClient()) return;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    // Notify same-tab listeners — the storage event only fires cross-tab.
    window.dispatchEvent(new CustomEvent('tnk:storage', { detail: { key } }));
  } catch {
    /* quota / private mode — ignore for demo */
  }
}

export function remove(key: string): void {
  if (!isClient()) return;
  window.localStorage.removeItem(PREFIX + key);
  window.dispatchEvent(new CustomEvent('tnk:storage', { detail: { key } }));
}

export function uid(): string {
  // Compact, collision-resistant-enough id for demo data.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// Storage keys
export const KEYS = {
  products: 'products',
  posts: 'posts',
  seeded: 'seeded',
  session: 'session',
} as const;

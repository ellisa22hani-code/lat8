// DEMO authentication.
//
// *** THIS IS NOT SECURE. ***
// Browser-based authentication cannot be production-secure. Credentials
// shipped to the client are visible to anyone, and localStorage is
// readable by any script on the same origin. This module exists only so
// the admin dashboard is usable without a backend. See README for the
// full disclaimer and what a real auth setup would look like.

import { KEYS, read, write, remove } from './storage';
import type { AdminSession } from './types';

// Demo credentials. Read from public env if provided, otherwise hardcoded
// defaults shown on the login page.
export const DEMO_EMAIL =
  process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL ?? 'admin@terraandknot.studio';
export const DEMO_PASSWORD =
  process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD ?? 'demo1234';

export function login(email: string, password: string): AdminSession | null {
  const ok =
    email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() &&
    password === DEMO_PASSWORD;
  if (!ok) return null;
  const session: AdminSession = {
    email: email.trim().toLowerCase(),
    loginAt: Date.now(),
    demo: true,
  };
  write(KEYS.session, session);
  return session;
}

export function getSession(): AdminSession | null {
  return read<AdminSession | null>(KEYS.session, null);
}

export function logout(): void {
  remove(KEYS.session);
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

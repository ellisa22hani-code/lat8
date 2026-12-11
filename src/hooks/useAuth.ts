'use client';

import { useCallback, useEffect, useState } from 'react';
import { getSession, login as doLogin, logout as doLogout } from '@/lib/auth';
import type { AdminSession } from '@/lib/types';

// DEMO auth hook. See src/lib/auth.ts — not production-secure.
export function useAuth() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(getSession());
    setReady(true);
    const sync = () => setSession(getSession());
    window.addEventListener('tnk:storage', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tnk:storage', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const s = doLogin(email, password);
    setSession(s);
    return s !== null;
  }, []);

  const logout = useCallback(() => {
    doLogout();
    setSession(null);
  }, []);

  return { session, ready, isAuthenticated: !!session, login, logout };
}

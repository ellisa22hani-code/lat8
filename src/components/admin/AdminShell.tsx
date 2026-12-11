'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';

const NAV = [
  { href: '/admin', label: 'Overview', icon: 'home' },
  { href: '/admin/products', label: 'Products', icon: 'box' },
  { href: '/admin/microblog', label: 'Journal', icon: 'feed' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { session, ready, isAuthenticated, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  // Auth gate — redirect to /admin/login if unauthenticated.
  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [ready, isAuthenticated, router]);

  if (!ready || !isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-cream-50">
        <div className="flex flex-col items-center gap-3 text-ink/70">
          <Spinner className="h-8 w-8" />
          <p className="text-sm">Checking session…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3">
            <div className="sticky top-8 rounded-2xl border border-olive/15 bg-cream p-5">
              <div className="flex items-center justify-between">
                <Link href="/" className="font-serif text-lg text-ink">
                  Terra <span className="text-terracotta">&amp;</span> Knot
                </Link>
                <button
                  className="lg:hidden rounded-md p-1 text-ink/60"
                  aria-label="Toggle menu"
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 6h18M3 12h18M3 18h18" />
                  </svg>
                </button>
              </div>
              <p className="mt-1 text-xs text-ink/50">Admin · demo</p>

              <nav className={`mt-5 ${menuOpen ? 'block' : 'hidden'} lg:block`} aria-label="Admin">
                <ul className="space-y-1">
                  {NAV.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            active
                              ? 'bg-olive/15 text-olive-700'
                              : 'text-ink/70 hover:bg-olive/10 hover:text-ink'
                          }`}
                          onClick={() => setMenuOpen(false)}
                        >
                          <NavIcon name={item.icon} />
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-6 pt-5 border-t border-olive/10">
                <p className="text-xs text-ink/50">Signed in as</p>
                <p className="text-sm font-medium text-ink truncate">{session?.email}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => {
                    logout();
                    router.replace('/admin/login');
                  }}
                >
                  Sign out
                </Button>
              </div>

              <div className="mt-5 rounded-lg bg-terracotta/10 border border-terracotta/20 p-3">
                <p className="text-xs text-terracotta-700 leading-relaxed">
                  Demo auth only. Not production-secure. See README.
                </p>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-9">{children}</main>
        </div>
      </div>
    </div>
  );
}

function NavIcon({ name }: { name: string }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  if (name === 'home') return <svg {...common}><path d="M3 11.5 12 4l9 7.5M5 10v10h14V10" /></svg>;
  if (name === 'box') return <svg {...common}><path d="M3 7.5 12 3l9 4.5v9L12 21 3 16.5v-9ZM3 7.5 12 12l9-4.5M12 12v9" /></svg>;
  if (name === 'feed') return <svg {...common}><path d="M4 4h12v16H6a2 2 0 0 1-2-2V4ZM8 8h4M8 12h4M8 16h3M16 4h2v14a2 2 0 0 1-2 2" /></svg>;
  return null;
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/lib/auth';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // If already logged in, bounce to the dashboard.
  useEffect(() => {
    if (isAuthenticated) router.replace('/admin');
  }, [isAuthenticated, router]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    // Simulate a tiny delay for UX (demo only).
    setTimeout(() => {
      const ok = login(email, password);
      setSubmitting(false);
      if (ok) {
        router.replace('/admin');
      } else {
        setError('Incorrect email or password. Try the demo credentials below.');
      }
    }, 250);
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="border-b border-olive/15 bg-cream/80 backdrop-blur">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-lg text-ink">
            Terra <span className="text-terracotta">&amp;</span> Knot
          </Link>
          <Link href="/" className="text-sm text-ink/60 hover:text-ink">← Back to site</Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-olive/15 bg-cream-50 p-8 shadow-sm">
            <h1 className="font-serif text-2xl text-ink">Admin sign in</h1>
            <p className="mt-2 text-sm text-ink/70">
              Manage products and journal posts.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-olive/25 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="you@studio.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-olive/25 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div role="alert" className="rounded-lg bg-terracotta/10 border border-terracotta/30 px-3.5 py-2.5 text-sm text-terracotta-700">
                  {error}
                </div>
              )}

              <Button type="submit" size="md" className="w-full" disabled={submitting}>
                {submitting ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>

            <div className="mt-6 rounded-lg bg-olive/10 border border-olive/20 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
                Demo credentials
              </p>
              <dl className="mt-2 space-y-1 text-sm text-ink/80">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/60">Email</dt>
                  <dd className="font-mono text-ink">{DEMO_EMAIL}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink/60">Password</dt>
                  <dd className="font-mono text-ink">{DEMO_PASSWORD}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-3 text-xs font-medium text-terracotta hover:text-terracotta-600"
              >
                Autofill demo credentials →
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-terracotta/30 bg-terracotta/5 p-4 text-xs text-terracotta-700 leading-relaxed">
            <p className="font-semibold">Demonstration only — not production-secure.</p>
            <p className="mt-1">
              Browser-based authentication cannot be production-secure.
              Credentials are shipped to the client and the session is stored
              in localStorage, readable by any script on this origin. Do not
              reuse these credentials or deploy this auth to a real product.
              See the README for what a production auth setup would require.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from './ui/Button';

const NAV = [
  { href: '/#shop', label: 'Shop' },
  { href: '/#story', label: 'Our Story' },
  { href: '/#journal', label: 'Journal' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-olive/15">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Terra & Knot home">
            <Logo />
            <span className="font-serif text-lg text-ink tracking-tight">
              Terra <span className="text-terracotta">&amp;</span> Knot
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink/80 hover:text-terracotta transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/admin"
              className="text-sm text-ink/60 hover:text-ink transition-colors"
            >
              Admin
            </Link>
            <Button href="/#shop" size="sm">Shop the collection</Button>
          </div>

          <button
            className="md:hidden rounded-full h-10 w-10 flex items-center justify-center text-ink"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-olive/15 bg-cream-50 animate-fade-in">
          <nav className="mx-auto max-w-content px-4 py-4 flex flex-col gap-3" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink/80 py-2"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-sm text-ink/60 py-2"
              onClick={() => setOpen(false)}
            >
              Admin
            </Link>
            <Button href="/#shop" size="sm" className="mt-2">
              Shop the collection
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#0F1B36" />
      <path
        d="M9 22c3-1 4-4 4-7s-1-6 3-6 4 3 4 6-1 6 3 7"
        stroke="#D87355"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="16" cy="13" r="2" fill="#F4EDE0" />
    </svg>
  );
}

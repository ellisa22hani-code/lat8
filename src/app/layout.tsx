import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Terra & Knot — Handmade ceramics for slow living',
    template: '%s · Terra & Knot',
  },
  description:
    'Wheel-thrown stoneware, made in small batches in Asheville, NC. Mugs, bowls, vases, and dinnerware fired by hand.',
  keywords: ['ceramics', 'pottery', 'handmade', 'stoneware', 'Asheville', 'small batch'],
  authors: [{ name: 'Terra & Knot Studio' }],
  openGraph: {
    title: 'Terra & Knot — Handmade ceramics for slow living',
    description: 'Wheel-thrown stoneware, made in small batches in Asheville, NC.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#D3BBA3',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Inter + Playfair Display via Google Fonts. Kept here so the
            static export includes the link without extra dependencies. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-ink bg-cream">{children}</body>
    </html>
  );
}

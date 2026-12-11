// next.config.mjs
// Static-export configuration so the same codebase deploys to Vercel,
// Netlify and GitHub Pages without changes.
//
// `output: 'export'` produces a fully static `out/` folder.
// `images.unoptimized` is required because the Next.js Image Optimization
// API needs a server, which static export cannot provide.
// `basePath` is configurable so the same build also works on a GitHub
// Pages project site (https://username.github.io/<repo>/).
//
// Set NEXT_PUBLIC_BASE_PATH="/<repo>" at build time for GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: true,
  // Three.js ships ESM that Next.js transpiles fine, but we keep it explicit
  // so the static export never tries to server-render it.
  transpilePackages: ['three'],
};

export default nextConfig;

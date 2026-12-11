# Terra & Knot

A modern, lightweight, responsive storefront and admin dashboard for an
artisan ceramics studio. Built with Next.js (App Router), TypeScript,
Tailwind CSS, and Three.js with WebGPU / WebGL progressive enhancement.

> **Business concept.** Terra & Knot is a fictional wheel-thrown stoneware
> studio in Asheville, NC. The storefront shows the collection, the studio
> story, testimonials (clearly marked as demo content), and a microblog of
> studio updates. The admin dashboard lets you manage products and posts.

---

## Table of contents

- [Highlights](#highlights)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Installation](#installation)
- [Development](#development)
- [Build](#build)
- [Admin dashboard](#admin-dashboard)
- [Deployment](#deployment)
  - [Vercel](#vercel)
  - [Netlify](#netlify)
  - [GitHub Pages](#github-pages)
- [Accessibility & performance](#accessibility--performance)
- [Important: demo auth is not production-secure](#important-demo-auth-is-not-production-secure)

---

## Highlights

- **Static export.** `output: 'export'` produces a fully static `out/`
  folder. The same build deploys to Vercel, Netlify, and GitHub Pages
  without code changes.
- **Three.js + WebGPU/WebGL progressive enhancement.** The hero has an
  ambient particle field rendered with Three.js. WebGPU capability is
  detected and reported; rendering uses WebGL2 with WebGL1 fallback. If no
  WebGL context is available, a CSS-only gradient field is shown instead.
- **Reduced-motion aware.** All decorative animation is disabled when the
  OS/browser requests reduced motion, and the Three.js scene renders a
  single static frame.
- **No database required.** All storefront and admin data lives in browser
  `localStorage`. Seeded on first visit; editable from the admin dashboard.
- **Full CRUD.** Products and microblog posts support create, read, update,
  and delete from a usable admin UI.
- **Loading, empty, and error states** throughout.
- **Responsive** from 320px up; mobile nav, responsive tables, fluid grids.

## Tech stack

| Layer       | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | Next.js 15 (App Router, static export)             |
| Language    | TypeScript                                         |
| Styling     | Tailwind CSS 3                                     |
| 3D          | Three.js (client-only, dynamic import, `ssr:false`)|
| State/data  | React hooks + `localStorage`                       |
| Auth        | Demo only — see disclaimer                         |
| Package mgr | npm                                                |

## Project structure

```
terra-and-knot/
├── .github/workflows/deploy.yml   # GitHub Pages CI
├── .env.example                   # Optional env vars (basePath, demo creds)
├── .gitignore
├── .nojekyll                      # Tells GitHub Pages not to ignore _next/
├── next.config.mjs                # Static export + configurable basePath
├── netlify.toml                   # Netlify build + SPA fallback + headers
├── package.json
├── postcss.config.js
├── tailwind.config.ts             # Brand palette (cream/olive/terracotta/ink)
├── tsconfig.json
├── vercel.json                    # Minimal Vercel config + security headers
├── public/
│   └── .nojekyll
└── src/
    ├── app/
    │   ├── admin/
    │   │   ├── layout.tsx          # Auth-aware wrapper (login exempt)
    │   │   ├── page.tsx            # Dashboard overview
    │   │   ├── login/page.tsx      # Demo login
    │   │   ├── products/page.tsx   # Product CRUD
    │   │   └── microblog/page.tsx  # Microblog CRUD
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx              # Root layout, fonts, metadata
    │   ├── not-found.tsx
    │   └── page.tsx                # Public landing page
    ├── components/
    │   ├── admin/
    │   │   ├── AdminShell.tsx      # Sidebar + auth gate
    │   │   ├── ProductForm.tsx
    │   │   └── MicroblogForm.tsx
    │   ├── ui/
    │   │   ├── Badge.tsx
    │   │   ├── Button.tsx          # Reusable button + link
    │   │   ├── EmptyState.tsx
    │   │   ├── Modal.tsx
    │   │   └── Spinner.tsx
    │   ├── About.tsx
    │   ├── Features.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── HeroCanvas.tsx          # Three.js scene (client-only)
    │   ├── Microblog.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductMockup.tsx       # CSS/SVG ceramic mockup
    │   ├── ProductShowcase.tsx
    │   └── Testimonials.tsx
    ├── hooks/
    │   ├── useAuth.ts
    │   ├── useLocalStorage.ts
    │   ├── useMicroblog.ts
    │   └── useProducts.ts
    └── lib/
        ├── auth.ts                 # Demo auth (NOT secure — see disclaimer)
        ├── render.ts               # WebGPU/WebGL detection
        ├── seed.ts                 # Initial demo data
        ├── storage.ts              # localStorage wrapper
        └── types.ts
```

## Installation

Requires Node.js 18.18+ (20 LTS recommended) and npm 10+.

```bash
git clone <your-repo-url> terra-and-knot
cd terra-and-knot
npm install
```

Copy the example env file if you want to customize the demo admin
credentials or set a basePath for GitHub Pages:

```bash
cp .env.example .env.local
```

## Development

```bash
npm run dev
```

The dev server runs on `http://localhost:3000`.

The Three.js hero canvas, the admin dashboard, and the storefront all work
in dev mode. Edits to `localStorage` data persist across reloads in the
same browser; use the **Reset to seed** button in the admin dashboard to
restore the original demo data.

## Build

```bash
npm run build
```

This produces a static export in `out/`. You can preview the production
build locally:

```bash
npx serve out
# or
npm run build && npx http-server out -p 3000
```

## Admin dashboard

- **URL:** `/admin`
- **Login:** `/admin/login`
- **Demo credentials** (shown on the login page):
  - Email: `admin@terraandknot.studio`
  - Password: `demo1234`
  - Click **Autofill demo credentials** to populate the form.

The dashboard provides:

- **Overview** — counts of products, sold-out pieces, catalog value, and
  recent items.
- **Products** — table with search, create/edit via modal forms, delete
  with confirmation, and a reset-to-seed button.
- **Journal** — list of microblog posts with create/edit/delete and reset.

All changes are stored in `localStorage` under the `tnk:` namespace. Clear
site data in your browser to re-seed.

## Deployment

The same static build works on all three platforms. No code changes
required.

### Vercel

`vercel.json` is included with minimal config — Vercel auto-detects
Next.js.

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New… → Project** and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `next build` (auto-detected).
5. Output directory: `out` (auto-detected from `vercel.json`).
6. Deploy.

Or via CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

### Netlify

`netlify.toml` is included with build command, publish directory, Node
version, SPA fallback, and security headers.

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Netlify, **Add new site → Import an existing project**.
3. Build command: `npm run build` (from `netlify.toml`).
4. Publish directory: `out` (from `netlify.toml`).
5. Deploy.

Or via CLI:

```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

### GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the static export
and publishes it to GitHub Pages. It automatically sets `basePath` to
`/<repo-name>` for project sites, or leaves it empty for user/org sites
(`username.github.io`).

**Option A — let the workflow handle it (recommended):**

1. Push the repo to GitHub.
2. In repo **Settings → Pages → Build and deployment → Source**, select
   **GitHub Actions**.
3. Push to `main`. The workflow builds and deploys automatically.
4. Your site lives at `https://<username>.github.io/<repo>/`.

**Option B — build locally and push the `out/` folder:**

1. Set the basePath for your project site:
   ```bash
   NEXT_PUBLIC_BASE_PATH=/<repo-name> npm run build
   ```
   For a user/org site (`username.github.io`), leave `NEXT_PUBLIC_BASE_PATH`
   empty.
2. Push the contents of `out/` to a `gh-pages` branch (or use
   [`gh-pages`](https://www.npmjs.com/package/gh-pages)):
   ```bash
   npx gh-pages -d out
   ```
3. In **Settings → Pages**, set the source branch to `gh-pages` / `/(root)`.

**Notes on GitHub Pages:**

- `.nojekyll` is included so GitHub Pages does not ignore the `_next/`
  folder.
- `basePath` is configurable via `NEXT_PUBLIC_BASE_PATH` and read in
  `next.config.mjs`. The workflow sets it automatically based on the repo
  name.
- `images.unoptimized: true` is set because the Next.js Image Optimization
  API requires a server, which static export cannot provide.
- All Three.js / WebGPU code is client-side only (loaded via `next/dynamic`
  with `ssr: false`) so the static export succeeds.

## Accessibility & performance

- **Semantic HTML** throughout (`header`, `nav`, `main`, `section`,
  `article`, `figure`, `footer`).
- **Color contrast** checked against WCAG AA: ink (#0F1B36) on cream
  (#F4EDE0) is ~15:1; terracotta (#D87355) on cream is ~3.5:1 and is used
  only for large text and non-text accents; olive (#8B865C) text on cream
  is ~3.4:1 and is used for secondary labels. Interactive elements have
  visible focus rings.
- **Reduced motion.** All decorative animations (hero float, Three.js
  scene, fade-ups) are disabled under `prefers-reduced-motion: reduce`.
- **Loading / empty / error states** are present in the product showcase,
  microblog, and every admin table.
- **Optimized 3D.** The hero scene uses a low particle count (≤140), capped
  pixel ratio, `powerPreference: 'low-power'`, and pauses rendering when
  the tab is hidden.
- **Fonts.** Inter + Playfair Display loaded with `preconnect` and a single
  combined stylesheet request.
- **No unnecessary dependencies.** Only `next`, `react`, `react-dom`, and
  `three` at runtime.

## Important: demo auth is not production-secure

The admin login in this project is for **demonstration only**.

- Credentials are shipped to the client (`DEMO_EMAIL`, `DEMO_PASSWORD` in
  `src/lib/auth.ts`) and are visible to anyone who opens the browser
  devtools.
- The session is stored in `localStorage`, which is readable by any script
  running on the same origin and offers no protection against XSS.
- There is no server, no token, no rate limiting, no session expiry, and
  no CSRF protection.

**Do not deploy this auth to a real product.** A production setup would
require, at minimum:

- A server-side auth provider (e.g. Auth0, Clerk, NextAuth.js with a
  database adapter, or a custom backend with secure password hashing).
- HTTP-only, Secure, SameSite cookies instead of localStorage.
- CSRF tokens, rate limiting, and audit logging.
- A real database with row-level authorization for product/post mutations.

The storefront (public pages) do not require auth and are safe to deploy
as-is.

---

© Terra & Knot Studio. Demonstration storefront. All testimonials are
sample content, not verified reviews.

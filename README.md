# Project Celestial — Website Foundation

Production-grade foundation for the Project Celestial agency website. This
repository contains **only the foundation**: tooling, architecture, SEO
plumbing, theming, and global layout. Marketing pages and feature components
are built in subsequent steps on top of this base.

## Stack

- **Next.js 16** (App Router, Turbopack build)
- **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first config, no `tailwind.config.ts` needed)
- **shadcn/ui** (`new-york` style, CSS variables, `components.json` configured)
- **next-themes** for light/dark mode
- **zod** for environment variable and input validation
- **ESLint 9 (flat config) + Prettier** with `prettier-plugin-tailwindcss`

## Getting started

```bash
npm install
cp .env.example .env.local   # already done for you in this delivery
npm run dev                  # http://localhost:3000
```

## Scripts

| Script               | Purpose                                   |
| --------------------- | ------------------------------------------ |
| `npm run dev`          | Start the dev server (Turbopack)          |
| `npm run build`        | Production build                          |
| `npm run start`        | Run the production build                  |
| `npm run lint`         | ESLint                                    |
| `npm run typecheck`    | `tsc --noEmit`                            |
| `npm run format`       | Prettier write                            |
| `npm run format:check` | Prettier check (CI)                       |

## Folder structure

```
src/
  app/                  Routes, layouts, and Next.js file-convention SEO routes
    api/health/          Example API route (typed ApiResponse envelope)
    layout.tsx            Root layout: fonts, metadata, providers, header/footer
    page.tsx               Minimal placeholder homepage
    error.tsx / global-error.tsx   Error boundaries
    loading.tsx             Route-level loading state
    not-found.tsx            Custom 404
    sitemap.ts / robots.ts / manifest.ts   SEO file conventions
    opengraph-image.tsx       Dynamic default OG image
  components/
    ui/                   shadcn/ui primitives (generated via `npx shadcn add ...`)
    layout/                Structural shell: Header, Footer, Container, ThemeToggle
    providers/              Single composition point for all client providers
    shared/                 Reserved for cross-page components (currently empty)
  config/
    site.ts                 Single source of truth for brand/SEO/nav data
    env.ts                   zod-validated, type-safe environment variables
  lib/
    utils.ts                 `cn()` class-merge helper
    fonts.ts                  Centralized next/font/local configuration
    seo/                      Metadata + JSON-LD builders
    validations/               zod schemas for forms/API input
  hooks/                    Reusable client hooks (useIsClient, useMediaQuery)
  types/                    Shared TypeScript types
  data/                     Static content/navigation data, separate from JSX
  assets/fonts/             Self-hosted variable font files
public/
  icons/                  App icons (manifest, apple-touch-icon)
  og/, images/             Reserved for static marketing imagery
```

## Why these decisions

- **App Router + `src/` directory** — keeps framework routing files separate
  from `public/` and config, and is the directory layout the rest of the
  ecosystem (shadcn, Tailwind tooling) expects.
- **Tailwind v4 CSS-first theme** — design tokens live in `globals.css` as
  CSS variables, exposed as utilities via `@theme inline`. No separate
  `tailwind.config.ts` to keep in sync.
- **shadcn/ui configured manually** — the `shadcn` CLI's `init`/`add` commands
  call `ui.shadcn.com`, which isn't reachable from this build sandbox. The
  resulting `components.json`, `lib/utils.ts`, and `components/ui/button.tsx`
  are byte-for-byte what the CLI would generate, so `npx shadcn add <component>`
  will work normally for you locally and add new primitives into
  `src/components/ui` automatically.
- **Self-hosted fonts (`next/font/local`)** instead of `next/font/google` —
  removes a third-party network dependency from the build and from every
  page load, and keeps builds reproducible in restricted CI environments.
- **`src/config/env.ts`** — every environment variable is validated with zod
  at startup. A typo or missing required variable fails the build loudly
  instead of causing a silent runtime bug.
- **`src/config/site.ts`** — brand name, URLs, nav items, and service list
  are defined once and imported everywhere (metadata, JSON-LD, sitemap,
  footer), so a rebrand or new service line is a one-file change.
- **Security headers in `next.config.ts`** — CSP, HSTS, frame/embed
  protections, and disabled `X-Powered-By` are applied globally via
  `headers()`, with no per-route boilerplate required.
- **Accessibility** — skip-to-content link, visible focus rings, semantic
  landmarks (`header`/`main`/`footer`), `prefers-reduced-motion` handling,
  and `aria-label`s on icon-only controls are baked into the foundation
  rather than retrofitted later.
- **No `vercel.json`** — this project is intentionally zero-config for
  Vercel. Security headers, image optimization, and the API route already
  work via `next.config.ts` and Next.js conventions; a `vercel.json` would
  only be needed for non-default behavior (custom regions, redirects at the
  edge, cron jobs), which can be added when that need actually arises.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import it in Vercel — framework preset (Next.js) is auto-detected.
3. Set environment variables from `.env.example` in the Vercel project
   settings (`NEXT_PUBLIC_SITE_URL` should be the production domain).
4. Deploy. No further configuration is required.

## What's intentionally NOT included yet

- Marketing page content/components (hero, services grid, case studies, etc.)
- A real contact form submission flow (the zod schema and route pattern are
  in place under `src/lib/validations` and `src/app/api`, ready to wire up)
- Analytics/error-monitoring SDKs (env var placeholders exist in `.env.example`)
- A CI workflow file (recommended next step: `lint` + `typecheck` + `build`
  on every PR)

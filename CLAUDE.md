# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

Monorepo for the Espacio Diseño website (espaciodiseno.com.ph), a design and interior fit-out company based in the Philippines. Two independent packages, each with its own `package.json`, lockfile and `node_modules` (there are no workspaces — install and run commands inside each folder):

- **`frontend/`** — Next.js 15 App Router site (React 19), fully static export to `out/`
- **`cms/`** — Sanity v3 Studio (React 18), the content editor for the site
- **`scripts/upload-to-sanity.mjs`** — one-off bulk uploader that pushes local images into Sanity and patches documents to reference them

The root `package.json` only exists to run both dev servers together with `concurrently`; it is not a workspace and does not install the packages. Because of its lockfile, `frontend/next.config.ts` pins `outputFileTracingRoot` to `frontend/` so Next doesn't treat the repo root as its project root. The site was migrated from Gatsby; the old standalone repo `andrew-vicencio/espacio-diseno` is kept on GitHub for history only.

## Commands

Use **Node 22** (pinned in `.node-version`, matching Cloudflare's build image). The Sanity v3 CLI crashes on Node 26 (`require is not defined in ES module scope` from `yargs/yargs`), because newer Node loads yargs 17's extensionless CJS file as ESM.

```bash
# repo root (after installing in root, frontend/ and cms/ separately)
npm install        # installs only concurrently and prettier
npm run dev        # frontend (localhost:3000) + cms Studio, prefixed output
npm run dev:frontend / npm run dev:cms   # just one of them
npm run format         # Prettier: 4 spaces, double quotes, 100 cols (2-space Markdown)
npm run format:check   # fails if any file isn't formatted

# frontend
cd frontend
npm install        # .npmrc sets legacy-peer-deps=true (needed for React 19 peer conflicts)
npm run dev        # next dev → localhost:3000
npm run build      # static export → out/ (fetches all Sanity content at build time)
npm run typecheck  # tsc --noEmit

# cms
cd cms
npm install
npm run dev        # sanity dev → local Studio (localhost:3333)
npm run deploy     # sanity deploy (hosted Studio; not deployed yet, no studio URL set)
npx sanity schema validate   # check schemas
npx sanity schema deploy     # push schemas to the dataset; rerun after any schema change so the Sanity MCP server/agents see it

# image upload (from repo root; needs frontend/node_modules installed)
node --env-file=.env scripts/upload-to-sanity.mjs
```

There is no test suite and no linter. Prettier (root `.prettierrc.json`, installed at the repo root) handles formatting, and `npm run typecheck` is the only correctness check.

## Architecture

### Content sources: Sanity + local JSON (migration in progress)

Content comes from two places, and which one a page uses matters:

- **Sanity** (project `lcurog0l`, dataset `production`): home page images (`homePage` singleton), clients, product categories, services, portfolio projects.
- **Local JSON in `frontend/src/data/`** (typed by `data/types.ts`): insights/blog posts (`posts.json`), product detail pages (`products.json`, keyed by category slug), careers (`jobs.json`). The sitemap also reads these files.

The CMS already has `post`, `product` and `testimonial` schemas, but the frontend does not read them yet — moving the remaining JSON-backed pages to Sanity is the unfinished part of the migration.

Note that home-page `ProductGrid` links come from Sanity `productCategory` slugs, while `/products/[product]` pages are generated from the keys of `products.json`; a category slug that is not also a key in `products.json` will link to a 404.

### Server page → client View pattern

Each route's `page.tsx` is an async Server Component that owns `metadata` and fetches from Sanity at build time via helpers in `frontend/src/lib/queries.ts` (GROQ strings + `getX()` functions). It passes the results as props to a sibling `"use client"` `*View.tsx` component (e.g. `HomeView`, `ServicesView`, `PortfolioView`) that handles rendering and Framer Motion animations.

Sanity-backed components accept their data as props **with static fallbacks** (e.g. `staticCategories` in `ProductGrid`), so the site still builds and renders if a document is missing or Sanity is empty. Keep this behaviour when wiring new content. Render Sanity images with `urlFor()` from `lib/sanityImage.ts`.

Because the site is a static export, content edited in Sanity Studio only appears on the live site after a new build/deploy.

### Static export constraints

`next.config.ts` sets `output: "export"`, `images.unoptimized: true` (plain `<img>`, no Image Optimization) and `trailingSlash: true`. There is no SSR and there are no API routes. Dynamic routes (`products/[product]`, `insights/[insight]`) must define `generateStaticParams()`. Metadata routes (`robots.ts`, `sitemap.ts`) need `export const dynamic = "force-static"` or the export build fails.

The contact form posts directly from the browser to Formspree. The hero video is hosted on Cloudflare R2, not in `public/`.

### Sanity Studio (`cms/`)

Schemas live in `cms/schemaTypes/` and must be registered in `schemaTypes/index.ts`. The desk structure in `sanity.config.ts` groups types into Editorial / Catalogue / Site sections; a new document type also needs a list item there to show up in Studio. `homePage` is a singleton pinned to `documentId('homePage')` — its list item id must stay different from that document id (`homePageSingleton`) or it disappears from the Site section.

### Frontend conventions

- `@/` maps to `frontend/src/`.
- `components/animations/animations.ts` holds the shared Framer Motion variants (FadeIn, SlideUp, SlideDown, SlideLeft, SlideRight, StaggeredFadeIn). Use these with `whileInView` for scroll effects rather than one-off configs.
- `components/General/` holds shared layout pieces (nav, footer, CTA, cards, breadcrumbs, contact form); `layout.tsx` wraps every route with NavBar + Footer.
- Styling is Tailwind first (SASS is available). Use the custom tokens from `tailwind.config.js` instead of raw hex: `espacio-red` (#ec2027, primary/CTAs), `espacio-green` (#68be5e), `iced-green` (#edf5eb, light section backgrounds), `espacio-black`, `light-grey`, `dark-grey`. Fonts: `font-montserrat` for headings, `font-source-sans` for body/buttons (loaded with `next/font/google` in `app/layout.tsx` as the `--font-montserrat` / `--font-source-sans` variables; don't add Google Fonts `@import`s to CSS, as they end up after Tailwind's rules and browsers ignore them). shadcn/ui components use the HSL CSS variables in `global.css`.

## Environment Variables

None are committed; the root `.gitignore` ignores `.env*` everywhere (except `.env.example`).

| Where            | Variable                                                      | Purpose                                                                                 |
| ---------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `frontend/`      | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Sanity client (`lib/sanity.ts`)                                                         |
| `frontend/`      | `SANITY_API_READ_TOKEN`                                       | Build-time read token; intentionally not `NEXT_PUBLIC_` so it never reaches the browser |
| `frontend/`      | `NEXT_PUBLIC_FORMSPREE_ID`                                    | Contact form endpoint                                                                   |
| `cms/`           | `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`           | See `cms/.env.example`                                                                  |
| repo root `.env` | `SANITY_TOKEN`                                                | Editor token for `scripts/upload-to-sanity.mjs`                                         |

## Deployment

The frontend deploys to **Cloudflare Pages** as a static build: build command `npm run build` in `frontend/`, output directory `out/`. Build settings and env vars live in the Cloudflare dashboard (there is no deploy config file in the repo). Cloudflare builds with Node 22 / npm 10, which is why `frontend/.npmrc` needs `legacy-peer-deps=true`. The Sanity Studio is deployed separately with `npm run deploy` in `cms/`.

**`main` is auto-deployed to production**: every push to `main` goes live, so only push to it when the change is ready to ship. Preview deployments are built only from branches named `release/*` (e.g. `release/contact-form`); use one of those for anything that needs a preview before it reaches `main`.

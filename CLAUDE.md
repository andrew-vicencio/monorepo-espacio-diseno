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
npm run deploy     # sanity deploy (unused: the Studio is hosted on Cloudflare Pages)
npx sanity schema validate   # check schemas
npx sanity schema deploy     # push schemas to the dataset; rerun after any schema change so the Sanity MCP server/agents see it

# image upload (from repo root; needs frontend/node_modules installed)
node --env-file=.env scripts/upload-to-sanity.mjs
```

There is no test suite and no linter. Prettier (root `.prettierrc.json`, installed at the repo root) handles formatting, and `npm run typecheck` is the only correctness check.

## Architecture

### Content sources: Sanity + local JSON (migration in progress)

Content comes from two places, and which one a page uses matters:

- **Sanity** (project `lcurog0l`, dataset `production`): site-wide settings (`siteSettings` singleton: contact details, social links, footer text, the consultation banner, the contact form's button, "How did you hear about us?" options and thank-you message, default SEO, the site icon), all Home page copy, images and SEO (`homePage` singleton; its services row shows the `service` documents marked `showOnHome`, and its Furniture heading also heads the products pages), all About page copy, images and SEO (`aboutPage` singleton; its company values also show on the Careers page), the Services, Portfolio, Products, Insights, Careers and Contact pages' copy, images and SEO (`servicesPage`, `portfolioPage`, `productsPage`, `insightsPage`, `careersPage` and `contactPage` singletons; `careersPage` also holds the team testimonials and the open positions, which link out to job boards; `insightsPage` also holds the article pages' "All insights" and "More insights" labels), the 404 page's text (`notFoundPage`), client testimonials (`testimonial` documents, all shown on the Home page in display order; the heading above them is on `homePage`), clients, product categories (each with optional SEO for its page), products (`products.json` is only their fallback), product tags (`productTag` documents that products link to), services, portfolio projects, insights posts (`posts.json` is only their fallback).
- **Local JSON in `frontend/src/data/`** (typed by `data/types.ts`): only fallbacks now, `products.json` (keyed by category slug) and `posts.json`, used when Sanity has no products or posts.

The goal is for every piece of page copy and imagery to be editable in Sanity, so clients can change the site without code changes; text still written into components is the unfinished part of the migration.

Singletons follow one pattern: a fetch helper in `frontend/src/lib/` (e.g. `getSiteSettings()`, `getHomePage()`) returns the Sanity document, or, only when the whole document is missing (or, for page singletons, has no text yet), today's content from `frontend/src/content/<name>.json`. That JSON has the same shape as the query result, with images as `{ "src": "/path/under/public", "alt": "…" }`, and is also the source for seeding the document into Sanity. `resolveImage()` in `lib/sanityImage.ts` turns either kind of image into a `{ src, alt }`. Page SEO is a `seo` object on the page's singleton, turned into Next metadata by `pageMetadata()` in `lib/seo.ts`; shared Studio fields (links, alt text, headings) live in `cms/schemaTypes/fields.ts` and the `pageLink` type. Page copy that needs paragraphs, bold or italic uses the `simpleText` type, rendered by `components/General/SimpleText.tsx`. Pass `resolveImage()` a width for large photos: Sanity then serves a resized WebP (never enlarged) instead of the original upload. Photos cut to a shape (`object-cover`) take their CSS position from the editor's hotspot: `position` from `resolveImage()`, or `focusPosition()` for images built with `urlFor()`, set as an inline `objectPosition` that overrides the component's own `object-*` class only when a hotspot is set. Give new cropped photo fields `options: { hotspot: true }`.

Product category pages (`/products/[product]`) are generated from the `productCategory` documents, and the menu's Products links take their labels from the category titles. The menu's links and order stay in code (`components/General/nav/navbar.tsx`), so its five category slugs (desking, panels, seating, storage, custom) must not change; Studio locks them and hides those categories' Delete and Unpublish (`isMenuCategory` in `cms/schemaTypes/productCategory.ts`). Products are listed newest first; ties (products created together, like the first import) fall back to `_id` order.

### Server page → client View pattern

Each route's `page.tsx` is an async Server Component that owns `metadata` and fetches from Sanity at build time via helpers in `frontend/src/lib/queries.ts` (GROQ strings + `getX()` functions). It passes the results as props to a sibling `"use client"` `*View.tsx` component (e.g. `HomeView`, `ServicesView`, `PortfolioView`) that handles rendering and Framer Motion animations.

Sanity-backed components accept their data as props **with static fallbacks** (e.g. `staticCategories` in `ProductGrid`), so the site still builds and renders if a document is missing or Sanity is empty. Keep this behaviour when wiring new content. Render Sanity images with `urlFor()` from `lib/sanityImage.ts`.

Because the site is a static export, content edited in Sanity Studio only appears on the live site after a new build/deploy.

### Page previews (`/preview`)

Studio's Preview tab (Sanity's Presentation tool, set up in `cms/previewConfig.ts`) shows drafts in `frontend/src/app/preview/`, static pages that load their content in the browser. Studio runs the queries with the editor's login, so previews need no token or server, and opened outside Studio they only show a message.

- Each preview is a client page that gives `PreviewPage` the same GROQ queries as the public page and renders the same `*View`. **A new page also needs a preview page**, plus an entry in `pages` in `cms/previewConfig.ts`; a new document type needs one in `locations`.
- Content helpers in `lib/` therefore come in three parts: the query, `toX(doc)`, which tidies a document (fallback content only when it's `null`), and `getX()`, which fetches at build time.
- Articles and product categories use `?slug=` (`/preview/insights/article/?slug=…`), because a static export can't make a page for a slug that isn't published yet. Studio can't match those to a document, so it lists the page's documents instead.
- Code that depends on the current address uses `usePublicPathname()` from `lib/previewPaths.ts`, which leaves out `/preview`. Links to public pages are sent to their previews by `StudioPreview`.
- Click-to-edit adds hidden characters to preview text (`stega` in `lib/previewStore.ts`). A Sanity text field that code compares, looks up or uses as an option must be added to `unmarkedFields` there, or the preview breaks.
- `lib/solidIcon.ts` loads Font Awesome with `require()` on purpose: an `import` puts every icon in the public pages' shared scripts.
- After upgrading Studio or any `@sanity/*` package, open a few previews, including an article: `StudioPreview` waits for an undocumented Studio message (`handshake/ack`), and Sanity has no guide for previews on a static Next export.

### Static export constraints

`next.config.ts` sets `output: "export"`, `images.unoptimized: true` (plain `<img>`, no Image Optimization) and `trailingSlash: true`. There is no SSR and there are no API routes. Dynamic routes (`products/[product]`, `insights/[insight]`) must define `generateStaticParams()`. Metadata routes (`robots.ts`, `sitemap.ts`) need `export const dynamic = "force-static"` or the export build fails.

The contact form posts directly from the browser to Formspree. Its Site Settings text reaches every form, including the one in the consultation pop-up, through `ContactFormTextProvider` in `layout.tsx`. The hero video is hosted on Cloudflare R2, not in `public/`.

### Sanity Studio (`cms/`)

Schemas live in `cms/schemaTypes/` and must be registered in `schemaTypes/index.ts`. The desk structure in `cms/structure.ts` puts Site Settings first, then a Pages folder of page singletons, then Editorial / Catalogue / Clients & Testimonials folders; a new document type also needs a list item there to show up in Studio. Singletons (`siteSettings` and the page documents: `homePage`, `aboutPage`, `servicesPage`, `portfolioPage`, `productsPage`, `insightsPage`, `careersPage`, `contactPage`, `notFoundPage`) are pinned to a document id equal to their type name; each list item id must stay different from that document id (`<type>Singleton`) or it disappears. A new singleton also goes in `singletonTypes` in `structure.ts`, which keeps it out of "Create new" and removes its delete, duplicate and unpublish actions.

A product's tags are picked with `cms/components/TagsInput.tsx`, which suggests existing `productTag` documents and creates missing ones already published. Queries turn them back into plain names, which the products page uses as filters.

The Services page's advantage icons are free Font Awesome solid icons, saved by name. `cms/components/IconPicker.tsx` shows a grid of 20 quick picks (listed in `cms/schemaTypes/advantageIcons.ts`) and a box for typing the name of any other free solid icon; the site draws whichever icon is saved (`frontend/src/lib/solidIcon.ts`), so a new icon needs no code change. The Studio only accepts icons its own `@fortawesome/free-solid-svg-icons` has, so that version (pinned exactly in `cms/package.json`) must never be newer than the frontend's, or editors could pick icons the site can't draw.

### Frontend conventions

- `@/` maps to `frontend/src/`.
- `components/animations/animations.ts` holds the shared Framer Motion variants (FadeIn, SlideUp, SlideDown, SlideLeft, SlideRight, StaggeredFadeIn). Use these with `whileInView` for scroll effects rather than one-off configs.
- `components/General/` holds shared layout pieces (nav, footer, CTA, cards, contact form); `layout.tsx` wraps every route with NavBar + Footer and owns the page's one `<main>`, so pages don't add their own.
- Styling is Tailwind first (SASS is available). Use the custom tokens from `tailwind.config.js` instead of raw hex: `espacio-red` (#ec2027, primary/CTAs), `espacio-green` (#68be5e), `iced-green` (#edf5eb, light section backgrounds), `espacio-black`, `light-grey`, `mid-grey` (small grey text and input outlines; `light-grey` is too faint for text), `dark-grey`, `charcoal` (#333, headings on `espacio-green`). Fonts: `font-montserrat` for headings, `font-source-sans` for body/buttons (loaded with `next/font/google` in `app/layout.tsx` as the `--font-montserrat` / `--font-source-sans` variables; don't add Google Fonts `@import`s to CSS, as they end up after Tailwind's rules and browsers ignore them). shadcn/ui components use the HSL CSS variables in `global.css`.
- Dark mode (`next-themes`, system setting plus the menu's `ThemeToggle`) works through the CSS variables in `global.css`, so use the tokens rather than `dark:` classes: `bg-background` / `bg-card` for surfaces instead of `bg-white`, `border-line` for dividers. `bg-white` stays white in both themes. The client logos' invert amount depends on the dark `--background`, so change them together.

## Environment Variables

None are committed; the root `.gitignore` ignores `.env*` everywhere (except `.env.example`).

| Where            | Variable                                                      | Purpose                                                                                 |
| ---------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `frontend/`      | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Sanity client (`lib/sanity.ts`)                                                         |
| `frontend/`      | `SANITY_API_READ_TOKEN`                                       | Build-time read token; intentionally not `NEXT_PUBLIC_` so it never reaches the browser |
| `frontend/`      | `NEXT_PUBLIC_FORMSPREE_ID`                                    | Contact form endpoint                                                                   |
| `cms/`           | `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`           | See `cms/.env.example`                                                                  |
| repo root `.env` | `SANITY_TOKEN`                                                | Editor token for `scripts/upload-to-sanity.mjs`                                         |

`cms/` also has `SANITY_STUDIO_PREVIEW_URL`, the site its previews load (`http://localhost:3000` when unset). In Cloudflare it is set on the `cms` project, separately for Preview and Production.

## Deployment

The frontend deploys to **Cloudflare Pages** as a static build: build command `npm run build` in `frontend/`, output directory `out/`. Build settings and env vars live in the Cloudflare dashboard (there is no deploy config file in the repo). Cloudflare builds with Node 22 / npm 10, which is why `frontend/.npmrc` needs `legacy-peer-deps=true`. The Sanity Studio is a second Cloudflare Pages project (`cms`) at https://cms-6mz.pages.dev, deployed from `main` with a preview Studio for every branch; the Vision query tool is only added when running it locally (`isDev` in `sanity.config.ts`).

Builds read Sanity without its CDN (`useCdn: false` in `lib/sanity.ts`), so a build started by a publish sees that publish. The plan is for a Sanity webhook to call a Cloudflare deploy hook on every publish; `docs/handover.md` lists that and the other handover steps (inviting editors, publishing the 16 draft products), and `docs/editor-guide.md` is the guide for the client's editors. Update the guide when Studio fields change.

**`main` is auto-deployed to production**: every push to `main` goes live, so only push to it when the change is ready to ship. Preview deployments are built only from branches named `release/*` (e.g. `release/contact-form`); use one of those for anything that needs a preview before it reaches `main`.

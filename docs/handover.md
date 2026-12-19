# Handing the Studio over to editors

Steps to finish the Sanity migration and let the client edit the site. Each one changes something outside the repo (GitHub, Sanity or Cloudflare), so do them, or approve them, one at a time.

## 1. Merge the migration

1. Merge the stacked PRs into `sanity-static-content`, bottom first.
2. Merge `sanity-static-content` into `main` (PR #1). This deploys the site.

Nothing visible should change on the live site: every page was checked against the previous build.

## 2. Publish the products

The 16 products are unpublished drafts in Studio → Catalogue → Products. They were held back because the old code on `main` would have shown them in a jumbled order.

1. Once step 1 is live, publish all 16 together, so they keep today's order.
2. Rebuild the site (step 4 makes this automatic). The products pages then read Sanity instead of `frontend/src/data/products.json`, with no visible change.

## 3. Deploy the Studio

Run `npm run deploy` in `cms/`, with `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` set (see `cms/.env.example`).

- **First deploy:** it asks for a hostname, which becomes `<hostname>.sanity.studio`.
- **Alternative:** the project's CORS list already allows `https://*.cms-6mz.pages.dev`, which suggests a Cloudflare Pages project was set up for the Studio at some point. If that's the one to keep, point its build at `cms/` (`npm run build`, output `dist/`) instead.
- **Afterwards:**
  - Put the Studio address in `CLAUDE.md` ("not deployed yet") and in `docs/editor-guide.md` ("Signing in").
  - The Vision query tool only appears when running the Studio locally, so editors won't see it.

## 4. Rebuild the site when content is published

The site is static, so a publish only shows after a new build. Connect the two:

1. **Create a Cloudflare deploy hook:** Cloudflare dashboard → Workers & Pages → the site's project → Settings → Builds → Deploy hooks → Add. Choose the `main` branch, then copy the URL. Treat it like a password: anyone with it can start builds.
2. **Create a Sanity webhook:** sanity.io/manage → the project → API → Webhooks → Create webhook.
   - **URL:** the deploy hook URL.
   - **Dataset:** `production`.
   - **Trigger on:** Create, Update and Delete.
   - **Filter:** `!(_type match "sanity.*") && !(_type match "system.*")`. This stops image uploads and internal records from starting builds.
   - **Drafts:** leave the drafts option off, so only publishing starts a build.
   - **HTTP method:** POST. No projection or secret is needed.
3. **Test it:** publish a small change, check that a build starts in Cloudflare, and confirm the change is live a few minutes later.

Builds now read the Sanity API directly (`useCdn: false` in `frontend/src/lib/sanity.ts`). The CDN can lag a minute behind a publish, and a build triggered by that publish would bake in the old content.

## 5. Check the build settings

In Cloudflare → the site's project → Settings → Variables, check that `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and `NEXT_PUBLIC_FORMSPREE_ID` are set. `SANITY_API_READ_TOKEN` is only needed if the dataset is made private.

## 6. Invite the editors

sanity.io/manage → the project → Members → Invite. Give editors a role that can edit and publish (Editor), and keep Administrator for the developer.

## 7. Walk them through it

Share `docs/editor-guide.md` and go through one real edit together: change a line of text, publish it, and watch it go live.

## Later

These were deliberately left for after the migration:

- an accessibility pass;
- letting editors choose how photos are cropped (Sanity's hotspot tool);
- replacing the hero video with a lighter format;
- sizing banner photos, so a huge upload can't slow a page down.

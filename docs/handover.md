# Handing the Studio over to editors

The Sanity migration is live. These steps are left before the client can edit the site themselves. Each one changes something outside the repo (Sanity or Cloudflare), so do them, or approve them, one at a time.

## 1. Publish the products

The 16 products are unpublished drafts in Studio → Catalogue → Products.

1. Publish all 16 together, so they keep today's order. Do this before step 2, or each one could start its own build.
2. Rebuild the site from the Cloudflare dashboard. The products pages then read Sanity instead of `frontend/src/data/products.json`, with no visible change.

## 2. Rebuild the site when content is published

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

## 3. Invite the editors

sanity.io/manage → the project → Members → Invite. Give editors a role that can edit and publish (Editor), and keep Administrator for the developer.

## 4. Walk them through it

Share `docs/editor-guide.md` and go through one real edit together: change a line of text, publish it, and watch it go live.

## Later

- When the site moves to espaciodiseno.com.ph, change `SANITY_STUDIO_PREVIEW_URL` in the Cloudflare `cms` project's Production settings to the new address and redeploy the Studio. Otherwise its previews keep loading the old one.
- Replace the hero video with a lighter format.

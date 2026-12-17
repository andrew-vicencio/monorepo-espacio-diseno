import type { PortableTextBlock } from "@portabletext/react";

/**
 * Local data-layer types.
 *
 * These mirror the field shapes Sanity returned so that a future developer can
 * swap `import data from '@/data/*.json'` for `client.fetch(QUERY)` with minimal
 * changes. Field names (`slug.current`, `image`, `publishedAt`, etc.) are kept
 * compatible with the Sanity schema documented in CLAUDE.md.
 */

export interface Slug {
    current: string;
}

export interface Job {
    _id: string;
    title: string;
    url: string;
    department: string;
}

export interface Post {
    _id: string;
    title: string;
    slug: Slug;
    excerpt: string;
    /** Cover photo for the article banner: a path under `public/` or a Sanity CDN URL. */
    image: string;
    /** The cover cropped to 3:2, for post cards. */
    thumbnail: string;
    publishedAt: string;
    _updatedAt: string;
    /** Portable Text, as Sanity stores it. */
    body: PortableTextBlock[];
}

/** A post in `posts.json`, the fallback when Sanity has none. */
export type LocalPost = Omit<Post, "thumbnail">;

export interface ProjectVideoAsset {
    asset: { url: string | null } | null;
}

export interface Project {
    _id: string;
    title: string | null;
    video: ProjectVideoAsset[] | null;
}

export interface ProductItem {
    _id: string;
    name: string;
    /** Filter tags on the products page, grouped under the product's category. */
    tags?: string[];
    /** Shown in the product's modal on the products pages. */
    description?: string;
    slug: Slug;
    /** Local image path under `public/`. Will become a Sanity image object later. */
    image: string;
    website: string;
}

/** Products keyed by category slug, as `products.json` is structured. */
export type ProductsByCategory = Record<string, ProductItem[]>;

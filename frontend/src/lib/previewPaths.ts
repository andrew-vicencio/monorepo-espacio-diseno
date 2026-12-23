import { usePathname } from "next/navigation";

const PREVIEW = "/preview";

export const isPreviewPath = (path: string) => /^\/preview(\/|$)/.test(path);

// The page's public address without a trailing slash; a preview counts as the page it shows.
export const usePublicPathname = () =>
    (usePathname() ?? "/").replace(/^\/preview(?=\/|$)/, "").replace(/\/$/, "") || "/";

// Articles and categories take their slug from the query, so new ones preview before they're built.
export function previewAddress({ pathname, hash }: URL) {
    const [section, slug] = pathname.split("/").filter(Boolean);

    if (section === "insights" && slug) return `${PREVIEW}/insights/article/?slug=${slug}`;
    if (section === "products" && slug) return `${PREVIEW}/products/category/?slug=${slug}`;

    return `${PREVIEW}${pathname}${hash}`;
}

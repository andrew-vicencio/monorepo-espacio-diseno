import type { Metadata } from "next";
import { resolveShareImage, type ContentImage } from "./sanityImage";
import { getSiteSettings } from "./siteSettings";

export type Seo = {
    title: string;
    description: string;
    shareTitle?: string;
    shareDescription?: string;
    shareImage?: ContentImage | null;
};

const SITE_URL = "https://espaciodiseno.com.ph";

// A page's openGraph replaces the layout's instead of merging, so every page spreads these in.
export const OPEN_GRAPH_BASE = {
    siteName: "Espacio Diseño",
    locale: "en_PH",
    type: "website",
} as const;

// Path is "" for the home page, otherwise like "/services".
export async function pageMetadata(seo: Seo, path: string): Promise<Metadata> {
    const url = `${SITE_URL}${path}`;
    const image = seo.shareImage
        ? resolveShareImage(seo.shareImage)
        : (await getSiteSettings()).shareImage;

    return {
        // The layout's title template skips the home page, which shares its segment.
        title: path ? seo.title : { absolute: `${seo.title} | Espacio Diseño` },
        description: seo.description,
        alternates: { canonical: url },
        openGraph: {
            ...OPEN_GRAPH_BASE,
            title: seo.shareTitle ?? `${seo.title} | Espacio Diseño`,
            description: seo.shareDescription ?? seo.description,
            url,
            images: [{ url: image.src, width: 1200, height: 630, alt: image.alt }],
        },
        // Other pages build their Twitter tags from Open Graph; Home keeps the site-wide ones.
        ...(path ? { twitter: { card: "summary_large_image" } } : {}),
    };
}

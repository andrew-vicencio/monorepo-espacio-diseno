import type { Metadata } from "next";
import { resolveImage, type ContentImage } from "./sanityImage";
import { getSiteSettings } from "./siteSettings";

export type Seo = {
    title: string;
    description: string;
    shareTitle?: string;
    shareDescription?: string;
    shareImage?: ContentImage | null;
};

const SITE_URL = "https://espaciodiseno.com.ph";

// Path is "" for the home page, otherwise like "/services".
export async function pageMetadata(seo: Seo, path: string): Promise<Metadata> {
    const url = `${SITE_URL}${path}`;
    const image = seo.shareImage
        ? resolveImage(seo.shareImage)
        : (await getSiteSettings()).shareImage;

    return {
        title: seo.title,
        description: seo.description,
        alternates: { canonical: url },
        openGraph: {
            title: seo.shareTitle ?? `${seo.title} | Espacio Diseño`,
            description: seo.shareDescription ?? seo.description,
            url,
            images: [{ url: image.src, width: 1200, height: 630, alt: image.alt }],
        },
        // Other pages build their Twitter tags from Open Graph; Home keeps the site-wide ones.
        ...(path ? { twitter: { card: "summary_large_image" } } : {}),
    };
}

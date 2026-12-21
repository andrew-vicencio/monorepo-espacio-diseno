import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./sanity";

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
    return builder.image(source);
}

// position: CSS that keeps the editor's focus point in view, only when one is set.
export type ResolvedImage = { src: string; alt: string; position?: string };

type Hotspot = { x: number; y: number };
type Crop = { top: number; bottom: number; left: number; right: number };
type SanityImage = { asset: { _ref: string }; hotspot?: Hotspot; crop?: Crop };

// A Sanity image, or a path under public/ in the fallback content.
export type ContentImage = (SanityImage & { alt: string }) | ResolvedImage;

// An image whose alt text comes from elsewhere, or isn't needed.
export type BareImage = SanityImage | { src: string };

export const withAlt = (image: BareImage, alt: string) => ({ ...image, alt }) as ContentImage;

// The focus point as a CSS position within the cropped photo; undefined leaves the component's own.
export function focusPosition(image: unknown) {
    const { hotspot, crop } = (image ?? {}) as { hotspot?: Hotspot; crop?: Crop };
    if (!hotspot) return undefined;

    const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {};
    const x = (hotspot.x - left) / (1 - left - right);
    const y = (hotspot.y - top) / (1 - top - bottom);
    const percent = (n: number) => `${Math.round(Math.min(1, Math.max(0, n)) * 100)}%`;

    return `${percent(x)} ${percent(y)}`;
}

export const BANNER_WIDTH = 2400;

// Sized (never enlarged) and compressed when given a width, otherwise the original file.
export function resolveImage(image: ContentImage, width?: number): ResolvedImage {
    if ("src" in image) return image;

    const src = width
        ? urlFor(image).width(width).fit("max").format("webp").quality(80).url()
        : urlFor(image).url();

    const position = focusPosition(image);

    return position ? { src, alt: image.alt, position } : { src, alt: image.alt };
}

// Cropped around the editor's focus point to the 1200×630 share size, as JPEG for every social site.
export function resolveShareImage(image: ContentImage): ResolvedImage {
    if ("src" in image) return image;

    const src = urlFor(image).width(1200).height(630).fit("crop").format("jpg").quality(80).url();

    return { src, alt: image.alt };
}

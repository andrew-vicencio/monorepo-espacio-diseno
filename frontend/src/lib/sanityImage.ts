import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./sanity";

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
    return builder.image(source);
}

export type ResolvedImage = { src: string; alt: string };

// A Sanity image, or a path under public/ in the fallback content.
export type ContentImage = { asset: { _ref: string }; alt: string } | ResolvedImage;

// Sized (never enlarged) and compressed when given a width, otherwise the original file.
export function resolveImage(image: ContentImage, width?: number): ResolvedImage {
    if ("src" in image) return image;

    const src = width
        ? urlFor(image).width(width).fit("max").format("webp").quality(80).url()
        : urlFor(image).url();

    return { src, alt: image.alt };
}

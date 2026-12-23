import { cache } from "react";
import defaults from "@/content/testimonials.json";
import type { ITestimonial } from "@/components/home/testimonials/TestimonialCarousel";
import { client } from "./sanity";
import { resolveImage, withAlt, type BareImage } from "./sanityImage";

export type TestimonialContent = {
    name: string;
    position?: string;
    company?: string;
    photo?: BareImage | null;
    quote: string;
};

// Twice the largest avatar, so an editor's big upload is never sent whole.
const PHOTO_WIDTH = 320;

// Editors separate paragraphs with a blank line.
export const toTestimonial = ({ name, position, company, photo, quote }: TestimonialContent) => {
    const resolved = photo ? resolveImage(withAlt(photo, ""), PHOTO_WIDTH) : undefined;

    return {
        name,
        position: position ?? "",
        organization: company,
        photo: resolved?.src,
        ...(resolved?.position ? { photoPosition: resolved.position } : {}),
        quote: quote
            .split(/\n\s*\n/)
            .map((paragraph) => paragraph.trim())
            .filter(Boolean),
    } satisfies ITestimonial;
};

export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && defined(name) && defined(quote)] | order(order asc, _createdAt asc){
  name,
  position,
  company,
  "photo": select(defined(photo.asset) => photo),
  quote
}`;

// Today's client testimonials stand in until there are some in Sanity.
export function toTestimonials(docs: TestimonialContent[]): ITestimonial[] {
    return (docs.length > 0 ? docs : (defaults as TestimonialContent[])).map(toTestimonial);
}

export const getTestimonials = cache(async () =>
    toTestimonials(await client.fetch(TESTIMONIALS_QUERY)),
);

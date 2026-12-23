import { cache } from "react";
import defaults from "@/content/contactPage.json";
import { client } from "./sanity";
import { resolveImage, type ContentImage, type ResolvedImage } from "./sanityImage";
import type { Seo } from "./seo";

export interface ContactPageContent {
    eyebrow?: string;
    title: string;
    text?: string;
    image: ContentImage;
    quote: { text: string; source?: string };
    seo: Seo;
}

export type ContactPage = Omit<ContactPageContent, "image"> & { image: ResolvedImage };

export const CONTACT_PAGE_QUERY = `*[_id == "contactPage"][0]{
  eyebrow,
  title,
  text,
  image,
  quote,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Contact Page document has its text.
export function toContactPage(doc: ContactPageContent | null): ContactPage {
    const content = doc ?? (defaults as ContactPageContent);

    return { ...content, image: resolveImage(content.image, 1600) };
}

export const getContactPage = cache(async () => {
    const doc: ContactPageContent | null = await client.fetch(CONTACT_PAGE_QUERY);

    return toContactPage(doc?.title ? doc : null);
});

import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import defaults from "@/content/servicesPage.json";
import { client } from "./sanity";
import { resolveImage, withAlt, type BareImage, type ResolvedImage } from "./sanityImage";
import type { Seo } from "./seo";

export type Advantage = { _key: string; icon: string; title: string; description?: string };

interface ServicesPageContent {
    title: string;
    heroImage: BareImage;
    intro?: PortableTextBlock[];
    advantages: { title: string; intro?: string; items?: Advantage[] };
    servicesHeading: string;
    seo: Seo;
}

export type ServicesPage = Omit<ServicesPageContent, "heroImage"> & { heroImage: ResolvedImage };

const SERVICES_PAGE_QUERY = `*[_id == "servicesPage"][0]{
  title,
  heroImage,
  intro,
  advantages,
  servicesHeading,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Services Page document has its text.
export const getServicesPage = cache(async (): Promise<ServicesPage> => {
    const doc: ServicesPageContent | null = await client.fetch(SERVICES_PAGE_QUERY);
    const content = doc?.title ? doc : (defaults as ServicesPageContent);

    // The photo sits behind the heading, so screen readers skip it.
    return { ...content, heroImage: resolveImage(withAlt(content.heroImage, "")) };
});

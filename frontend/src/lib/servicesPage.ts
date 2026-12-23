import { cache } from "react";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { PortableTextBlock } from "@portabletext/react";
import defaults from "@/content/servicesPage.json";
import { client } from "./sanity";
import {
    BANNER_WIDTH,
    resolveImage,
    withAlt,
    type BareImage,
    type ResolvedImage,
} from "./sanityImage";
import type { Seo } from "./seo";
import { solidIcon } from "./solidIcon";

type AdvantageContent = { _key: string; icon: string; title: string; description?: string };

export type Advantage = Omit<AdvantageContent, "icon"> & { icon?: IconDefinition };

export interface ServicesPageContent {
    title: string;
    heroImage: BareImage;
    intro?: PortableTextBlock[];
    advantages: { title: string; intro?: string; items?: AdvantageContent[] };
    servicesHeading: string;
    seo: Seo;
}

export type ServicesPage = Omit<ServicesPageContent, "heroImage" | "advantages"> & {
    heroImage: ResolvedImage;
    advantages: Omit<ServicesPageContent["advantages"], "items"> & { items?: Advantage[] };
};

export const SERVICES_PAGE_QUERY = `*[_id == "servicesPage"][0]{
  title,
  heroImage,
  intro,
  advantages,
  servicesHeading,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Services Page document has its text.
export function toServicesPage(doc: ServicesPageContent | null): ServicesPage {
    const content = doc ?? (defaults as ServicesPageContent);
    const { heroImage, advantages } = content;

    // Icons are looked up here, so the page's browser code doesn't carry all of Font Awesome.
    return {
        ...content,
        // The photo sits behind the heading, so screen readers skip it.
        heroImage: resolveImage(withAlt(heroImage, ""), BANNER_WIDTH),
        advantages: {
            ...advantages,
            items: advantages.items?.map((item) => ({ ...item, icon: solidIcon(item.icon) })),
        },
    };
}

export const getServicesPage = cache(async () => {
    const doc: ServicesPageContent | null = await client.fetch(SERVICES_PAGE_QUERY);

    return toServicesPage(doc?.title ? doc : null);
});

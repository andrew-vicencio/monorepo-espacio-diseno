import { cache } from "react";
import defaults from "@/content/homePage.json";
import { client } from "./sanity";
import {
    resolveImage,
    withAlt,
    type BareImage,
    type ContentImage,
    type ResolvedImage,
} from "./sanityImage";
import type { Seo } from "./seo";

export type PageLink = { label: string; href: string };
export type SectionHeading = { eyebrow?: string; title: string };
export type ProductsHeading = SectionHeading & { link: PageLink };

type TextBlock = { eyebrow?: string; heading: string };

export type HomeHero = TextBlock & {
    text?: string;
    primaryButton: PageLink;
    secondaryButton?: PageLink;
    videoUrl: string;
    poster: string;
};

export type HomeServicesSection = SectionHeading & {
    allServices: { label: string; showAsCard?: boolean; cardText?: string };
};

export type HomeService = { title: string; image: ResolvedImage | null };

export interface HomePageContent {
    hero: Omit<HomeHero, "poster"> & { poster?: BareImage | null };
    intro: TextBlock & { primaryButton: PageLink; secondaryButton?: PageLink };
    breakImage1: ContentImage;
    servicesSection: HomeServicesSection;
    services: { title: string; image: ContentImage | null }[];
    rendersSection: SectionHeading;
    renders: ContentImage[] | null;
    commitment: TextBlock & { button: PageLink };
    breakImage2: ContentImage;
    productsSection: ProductsHeading;
    productsTagline: string;
    clientsSection: SectionHeading;
    testimonialsSection?: SectionHeading;
    closingStatement: string;
    seo: Seo;
}

export type HomePage = Omit<
    HomePageContent,
    "hero" | "breakImage1" | "breakImage2" | "services" | "renders" | "testimonialsSection"
> & {
    hero: HomeHero;
    breakImage1: ResolvedImage;
    breakImage2: ResolvedImage;
    services: HomeService[];
    renders: ResolvedImage[];
    testimonialsSection: SectionHeading;
};

// Images without a file are left out, so the page never asks for a missing one.
export const HOME_PAGE_QUERY = `*[_id == "homePage"][0]{
  hero{ ..., "poster": select(defined(poster.asset) => poster) },
  intro,
  breakImage1,
  servicesSection,
  "services": *[_type == "service" && showOnHome == true] | order(order asc, _createdAt asc)[0...5]{
    title,
    "image": coalesce(select(defined(homeImage.asset) => homeImage), select(defined(image.asset) => image))
  },
  rendersSection,
  "renders": renders[defined(asset)],
  commitment,
  breakImage2,
  productsSection,
  productsTagline,
  clientsSection,
  testimonialsSection,
  closingStatement,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Home Page document has its text.
export function toHomePage(doc: HomePageContent | null): HomePage {
    const content = doc ?? (defaults as HomePageContent);
    const serviceSlots = content.servicesSection.allServices.showAsCard ? 4 : 5;

    return {
        ...content,
        hero: {
            ...content.hero,
            poster: resolveImage(withAlt(content.hero.poster ?? defaults.hero.poster, ""), 1920)
                .src,
        },
        breakImage1: resolveImage(content.breakImage1, 1200),
        breakImage2: resolveImage(content.breakImage2, 1200),
        services: content.services.slice(0, serviceSlots).map(({ title, image }) => ({
            title,
            image: image && resolveImage(image, 900),
        })),
        renders: (content.renders ?? []).map((image) => resolveImage(image, 600)),
        // Added after the Home Page was first published, so older documents lack it.
        testimonialsSection: content.testimonialsSection ?? defaults.testimonialsSection,
    };
}

export const getHomePage = cache(async () => {
    const doc: HomePageContent | null = await client.fetch(HOME_PAGE_QUERY);

    return toHomePage(doc?.hero ? doc : null);
});

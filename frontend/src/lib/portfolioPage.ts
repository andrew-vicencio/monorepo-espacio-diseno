import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import defaults from "@/content/portfolioPage.json";
import { client } from "./sanity";
import {
    BANNER_WIDTH,
    resolveImage,
    withAlt,
    type BareImage,
    type ResolvedImage,
} from "./sanityImage";
import type { Seo } from "./seo";

export interface PortfolioPageContent {
    title: string;
    heroImage: BareImage;
    intro?: PortableTextBlock[];
    featuredHeading: string;
    galleryHeading: string;
    emptyText: string;
    seo: Seo;
}

export type PortfolioPage = Omit<PortfolioPageContent, "heroImage"> & {
    heroImage: ResolvedImage;
};

export const PORTFOLIO_PAGE_QUERY = `*[_id == "portfolioPage"][0]{
  title,
  heroImage,
  intro,
  featuredHeading,
  galleryHeading,
  emptyText,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Portfolio Page document has its text.
export function toPortfolioPage(doc: PortfolioPageContent | null): PortfolioPage {
    const content = doc ?? (defaults as PortfolioPageContent);

    // The photo sits behind the heading, so screen readers skip it.
    return { ...content, heroImage: resolveImage(withAlt(content.heroImage, ""), BANNER_WIDTH) };
}

export const getPortfolioPage = cache(async () => {
    const doc: PortfolioPageContent | null = await client.fetch(PORTFOLIO_PAGE_QUERY);

    return toPortfolioPage(doc?.title ? doc : null);
});

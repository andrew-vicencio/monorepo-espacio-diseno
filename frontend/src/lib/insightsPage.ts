import { cache } from "react";
import defaults from "@/content/insightsPage.json";
import { client } from "./sanity";
import {
    BANNER_WIDTH,
    resolveImage,
    withAlt,
    type BareImage,
    type ResolvedImage,
} from "./sanityImage";
import type { Seo } from "./seo";

export interface InsightsPageContent {
    banner: BareImage;
    title: string;
    articlePages: { backLabel: string; relatedHeading: string };
    seo: Seo;
}

export type InsightsPage = Omit<InsightsPageContent, "banner"> & { banner: ResolvedImage };

export const INSIGHTS_PAGE_QUERY = `*[_id == "insightsPage"][0]{
  banner,
  title,
  articlePages,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Insights Page document has its text.
export function toInsightsPage(doc: InsightsPageContent | null): InsightsPage {
    const content = doc ?? (defaults as InsightsPageContent);

    // The banner sits behind the heading, so screen readers skip it.
    return { ...content, banner: resolveImage(withAlt(content.banner, ""), BANNER_WIDTH) };
}

export const getInsightsPage = cache(async () => {
    const doc: InsightsPageContent | null = await client.fetch(INSIGHTS_PAGE_QUERY);

    return toInsightsPage(doc?.title ? doc : null);
});

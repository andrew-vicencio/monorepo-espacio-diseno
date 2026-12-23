import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import defaults from "@/content/careersPage.json";
import type { ITestimonial } from "@/components/home/testimonials/TestimonialCarousel";
import { client } from "./sanity";
import {
    BANNER_WIDTH,
    resolveImage,
    withAlt,
    type BareImage,
    type ResolvedImage,
} from "./sanityImage";
import type { Seo } from "./seo";
import { toTestimonial, type TestimonialContent } from "./testimonials";

export type CulturePoint = { title: string; description?: string };
export type Benefit = { title: string; details?: string[] };
export type Job = { _key: string; title: string; department?: string; url: string };

export interface CareersPageContent {
    title: string;
    heroImage: BareImage;
    team: { title: string; items: TestimonialContent[] };
    culture: { title: string; intro?: string; items: CulturePoint[] };
    joinBand: { heading: string; buttonLabel: string };
    benefits: { title: string; intro?: PortableTextBlock[]; items: Benefit[] };
    positions: { title: string; jobs?: Job[] | null; emptyText: string };
    seo: Seo;
}

export type CareersPage = Omit<CareersPageContent, "heroImage" | "team" | "positions"> & {
    heroImage: ResolvedImage;
    team: { title: string; items: ITestimonial[] };
    positions: { title: string; jobs: Job[]; emptyText: string };
};

export const CAREERS_PAGE_QUERY = `*[_id == "careersPage"][0]{
  title,
  heroImage,
  team{ title, items[]{ name, position, "photo": select(defined(photo.asset) => photo), quote } },
  culture,
  joinBand,
  benefits,
  positions,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Careers Page document has its text.
export function toCareersPage(doc: CareersPageContent | null): CareersPage {
    const content = doc ?? (defaults as CareersPageContent);

    return {
        ...content,
        // The banner sits behind the heading, so screen readers skip it.
        heroImage: resolveImage(withAlt(content.heroImage, ""), BANNER_WIDTH),
        team: { ...content.team, items: content.team.items.map(toTestimonial) },
        positions: { ...content.positions, jobs: content.positions.jobs ?? [] },
    };
}

export const getCareersPage = cache(async () => {
    const doc: CareersPageContent | null = await client.fetch(CAREERS_PAGE_QUERY);

    return toCareersPage(doc?.title ? doc : null);
});

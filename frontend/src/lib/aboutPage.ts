import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import type { CommunityEvent } from "@/components/about/EventStrip";
import defaults from "@/content/aboutPage.json";
import type { PageLink } from "./homePage";
import { client } from "./sanity";
import { resolveImage, type ContentImage, type ResolvedImage } from "./sanityImage";
import type { Seo } from "./seo";

// An image whose alt text comes from elsewhere, or isn't needed.
type BareImage = { asset: { _ref: string } } | { src: string };

export type CompanyValue = { title: string; description?: string };

export type Engagement = { title: string; text: PortableTextBlock[]; photos: ResolvedImage[] };

export type Affiliation = { name: string; logo: ResolvedImage; description?: string };

interface AboutPageContent {
    banner: ContentImage;
    title: string;
    tagline: { heading: string; text?: string };
    storyImage: ContentImage;
    story: PortableTextBlock[];
    values: { title: string; items: CompanyValue[] };
    careersBand: { heading: string; button: PageLink };
    communityImage: ContentImage;
    community: { title: string; text: PortableTextBlock[] };
    events: (ContentImage & { name?: string })[] | null;
    engagements: { title: string; text: PortableTextBlock[]; photos: ContentImage[] }[] | null;
    decorativeImage: BareImage;
    affiliations: {
        title: string;
        items: { name: string; logo: BareImage; description?: string }[] | null;
    };
    seo: Seo;
}

export type AboutPage = Omit<
    AboutPageContent,
    | "banner"
    | "storyImage"
    | "communityImage"
    | "events"
    | "engagements"
    | "decorativeImage"
    | "affiliations"
> & {
    banner: ResolvedImage;
    storyImage: ResolvedImage;
    communityImage: ResolvedImage;
    events: CommunityEvent[];
    engagements: Engagement[];
    decorativeImage: ResolvedImage;
    affiliations: { title: string; items: Affiliation[] };
};

// Images without a file are left out, so the page never asks for a missing one.
const ABOUT_PAGE_QUERY = `*[_id == "aboutPage"][0]{
  banner,
  title,
  tagline,
  storyImage,
  story,
  values,
  careersBand,
  communityImage,
  community,
  "events": events[defined(asset)],
  "engagements": engagements[]{ title, text, "photos": photos[defined(asset)] },
  decorativeImage,
  affiliations{ title, "items": items[defined(logo.asset)] },
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Large photos are resized to about the most they're ever shown at.
const PHOTO_WIDTH = 1600;
const STRIP_WIDTH = 2400;

const withAlt = (image: BareImage, alt: string) => ({ ...image, alt }) as ContentImage;

// Today's content stands in until the About Page document has its text.
export const getAboutPage = cache(async (): Promise<AboutPage> => {
    const doc: AboutPageContent | null = await client.fetch(ABOUT_PAGE_QUERY);
    const content = doc?.title ? doc : (defaults as AboutPageContent);

    return {
        ...content,
        banner: resolveImage(content.banner),
        storyImage: resolveImage(content.storyImage, PHOTO_WIDTH),
        communityImage: resolveImage(content.communityImage),
        events: (content.events ?? []).map(({ name, ...image }) => {
            const { src, alt } = resolveImage(image as ContentImage);
            return { image: src, alt, name };
        }),
        engagements: (content.engagements ?? []).map(({ photos, ...engagement }) => ({
            ...engagement,
            photos: photos.map((photo) => resolveImage(photo, PHOTO_WIDTH)),
        })),
        decorativeImage: resolveImage(withAlt(content.decorativeImage, ""), STRIP_WIDTH),
        affiliations: {
            title: content.affiliations.title,
            items: (content.affiliations.items ?? []).map(({ logo, ...affiliation }) => ({
                ...affiliation,
                logo: resolveImage(withAlt(logo, `${affiliation.name} logo`)),
            })),
        },
    };
});

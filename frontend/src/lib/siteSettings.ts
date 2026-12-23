import { cache } from "react";
import defaults from "@/content/siteSettings.json";
import { client } from "./sanity";
import {
    resolveImage,
    resolveShareImage,
    urlFor,
    type BareImage,
    type ContentImage,
    type ResolvedImage,
} from "./sanityImage";

export type SocialPlatform = "instagram" | "facebook" | "linkedin" | "tiktok" | "youtube" | "x";
export type SocialLink = { platform: SocialPlatform; url?: string };

type ConsultationContent = {
    eyebrow?: string;
    heading: string;
    text?: string;
    buttonLabel: string;
    image: ContentImage;
    formTitle: string;
    formText?: string;
};

export type Consultation = Omit<ConsultationContent, "image"> & { image: ResolvedImage };

export type ContactFormText = {
    buttonLabel: string;
    referralOptions: string[];
    thankYouHeading: string;
    thankYouText?: string;
};

export interface SiteSettingsContent {
    address: string;
    phone: string;
    email: string;
    socialLinks?: SocialLink[];
    footerText: string;
    footerTagline?: string;
    consultation: ConsultationContent;
    contactForm?: ContactFormText;
    siteTitle: string;
    siteDescription: string;
    shareImage: ContentImage;
    siteIcon?: BareImage | null;
    keywords?: string[];
}

export type SiteSettings = Omit<
    SiteSettingsContent,
    | "address"
    | "socialLinks"
    | "contactForm"
    | "consultation"
    | "shareImage"
    | "siteIcon"
    | "keywords"
> & {
    addressLines: string[];
    socialLinks: SocialLink[];
    contactForm: ContactFormText;
    consultation: Consultation;
    shareImage: ResolvedImage;
    siteIcon: { tab: string; apple: string };
    keywords: string[];
};

export const SITE_SETTINGS_QUERY = `*[_id == "siteSettings"][0]{
  address,
  phone,
  email,
  socialLinks[]{ platform, url },
  footerText,
  footerTagline,
  consultation,
  contactForm,
  siteTitle,
  siteDescription,
  shareImage,
  siteIcon,
  keywords
}`;

const iconUrl = (image: BareImage, size: number) =>
    "src" in image ? image.src : urlFor(image).width(size).height(size).format("png").url();

// Today's content stands in until the Site Settings document exists.
export function toSiteSettings(doc: SiteSettingsContent | null): SiteSettings {
    const content = doc ?? (defaults as SiteSettingsContent);

    return {
        ...content,
        addressLines: content.address
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
        socialLinks: content.socialLinks ?? [],
        contactForm: content.contactForm ?? defaults.contactForm,
        consultation: {
            ...content.consultation,
            image: resolveImage(content.consultation.image, 900),
        },
        shareImage: resolveShareImage(content.shareImage),
        siteIcon: content.siteIcon
            ? { tab: iconUrl(content.siteIcon, 512), apple: iconUrl(content.siteIcon, 180) }
            : { tab: "/icon.png", apple: "/apple-icon.png" },
        keywords: content.keywords ?? [],
    };
}

export const getSiteSettings = cache(async () =>
    toSiteSettings(await client.fetch(SITE_SETTINGS_QUERY)),
);

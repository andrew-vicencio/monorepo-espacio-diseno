"use client";

import type { ComponentProps } from "react";
import HomeView from "@/app/HomeView";
import { ContactFormTextProvider } from "@/components/General/contact-form/ContactFormText";
import PreviewPage from "@/components/preview/PreviewPage";
import { HOME_PAGE_QUERY, toHomePage, type HomePageContent } from "@/lib/homePage";
import { CLIENTS_QUERY, PRODUCT_CATEGORIES_QUERY } from "@/lib/queries";
import { SITE_SETTINGS_QUERY, toSiteSettings, type SiteSettingsContent } from "@/lib/siteSettings";
import { TESTIMONIALS_QUERY, toTestimonials, type TestimonialContent } from "@/lib/testimonials";

type HomeViewProps = ComponentProps<typeof HomeView>;

type Drafts = {
    page: HomePageContent | null;
    clients: HomeViewProps["clients"];
    categories: HomeViewProps["productCategories"];
    testimonials: TestimonialContent[];
    settings: SiteSettingsContent | null;
};

const queries = {
    page: HOME_PAGE_QUERY,
    clients: CLIENTS_QUERY,
    categories: PRODUCT_CATEGORIES_QUERY,
    testimonials: TESTIMONIALS_QUERY,
    settings: SITE_SETTINGS_QUERY,
};

export default function HomePreviewPage() {
    return (
        <PreviewPage<Drafts> queries={queries}>
            {({ page, clients, categories, testimonials, settings }) => {
                const { consultation, contactForm } = toSiteSettings(settings);

                return (
                    <ContactFormTextProvider text={contactForm}>
                        <HomeView
                            content={toHomePage(page)}
                            clients={clients}
                            productCategories={categories}
                            testimonials={toTestimonials(testimonials)}
                            consultation={consultation}
                        />
                    </ContactFormTextProvider>
                );
            }}
        </PreviewPage>
    );
}

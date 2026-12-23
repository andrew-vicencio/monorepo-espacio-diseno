"use client";

import type { ComponentProps } from "react";
import ServicesView from "@/app/services/ServicesView";
import { ContactFormTextProvider } from "@/components/General/contact-form/ContactFormText";
import PreviewPage from "@/components/preview/PreviewPage";
import { SERVICES_QUERY } from "@/lib/queries";
import { SERVICES_PAGE_QUERY, toServicesPage, type ServicesPageContent } from "@/lib/servicesPage";
import { SITE_SETTINGS_QUERY, toSiteSettings, type SiteSettingsContent } from "@/lib/siteSettings";

type Drafts = {
    page: ServicesPageContent | null;
    services: ComponentProps<typeof ServicesView>["services"];
    settings: SiteSettingsContent | null;
};

export default function ServicesPreviewPage() {
    return (
        <PreviewPage<Drafts>
            queries={{
                page: SERVICES_PAGE_QUERY,
                services: SERVICES_QUERY,
                settings: SITE_SETTINGS_QUERY,
            }}
        >
            {({ page, services, settings }) => {
                const { consultation, contactForm } = toSiteSettings(settings);

                return (
                    <ContactFormTextProvider text={contactForm}>
                        <ServicesView
                            content={toServicesPage(page)}
                            services={services}
                            consultation={consultation}
                        />
                    </ContactFormTextProvider>
                );
            }}
        </PreviewPage>
    );
}

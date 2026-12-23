"use client";

import CareersView from "@/app/careers/CareersView";
import PreviewPage from "@/components/preview/PreviewPage";
import { ABOUT_PAGE_QUERY, toAboutPage, type AboutPageContent } from "@/lib/aboutPage";
import { CAREERS_PAGE_QUERY, toCareersPage, type CareersPageContent } from "@/lib/careersPage";
import { SITE_SETTINGS_QUERY, toSiteSettings, type SiteSettingsContent } from "@/lib/siteSettings";

type Drafts = {
    page: CareersPageContent | null;
    about: AboutPageContent | null;
    settings: SiteSettingsContent | null;
};

export default function CareersPreviewPage() {
    return (
        <PreviewPage<Drafts>
            queries={{
                page: CAREERS_PAGE_QUERY,
                about: ABOUT_PAGE_QUERY,
                settings: SITE_SETTINGS_QUERY,
            }}
        >
            {({ page, about, settings }) => (
                <CareersView
                    content={toCareersPage(page)}
                    values={toAboutPage(about).values}
                    email={toSiteSettings(settings).email}
                />
            )}
        </PreviewPage>
    );
}

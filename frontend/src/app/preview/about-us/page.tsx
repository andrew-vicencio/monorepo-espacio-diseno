"use client";

import AboutView from "@/app/about-us/AboutView";
import PreviewPage from "@/components/preview/PreviewPage";
import { ABOUT_PAGE_QUERY, toAboutPage, type AboutPageContent } from "@/lib/aboutPage";

type Drafts = { page: AboutPageContent | null };

export default function AboutPreviewPage() {
    return (
        <PreviewPage<Drafts> queries={{ page: ABOUT_PAGE_QUERY }}>
            {({ page }) => <AboutView content={toAboutPage(page)} />}
        </PreviewPage>
    );
}

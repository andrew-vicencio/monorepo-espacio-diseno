"use client";

import { useSearchParams } from "next/navigation";
import ArticleView from "@/app/insights/[insight]/ArticleView";
import { ContactFormTextProvider } from "@/components/General/contact-form/ContactFormText";
import PreviewMessage from "@/components/preview/PreviewMessage";
import PreviewPage from "@/components/preview/PreviewPage";
import { INSIGHTS_PAGE_QUERY, toInsightsPage, type InsightsPageContent } from "@/lib/insightsPage";
import { findInsight, toInsights, type SanityPost } from "@/lib/posts";
import { POSTS_QUERY } from "@/lib/queries";
import { SITE_SETTINGS_QUERY, toSiteSettings, type SiteSettingsContent } from "@/lib/siteSettings";

type Drafts = {
    page: InsightsPageContent | null;
    posts: SanityPost[];
    settings: SiteSettingsContent | null;
};

export default function ArticlePreviewPage() {
    const slug = useSearchParams().get("slug");

    return (
        <PreviewPage<Drafts>
            key={slug}
            queries={{
                page: INSIGHTS_PAGE_QUERY,
                posts: POSTS_QUERY,
                settings: SITE_SETTINGS_QUERY,
            }}
        >
            {({ page, posts, settings }) => {
                const { post, related } = findInsight(toInsights(posts), slug);
                const { consultation, contactForm } = toSiteSettings(settings);

                if (!post) return <PreviewMessage>No article has this address.</PreviewMessage>;

                return (
                    <ContactFormTextProvider text={contactForm}>
                        <ArticleView
                            post={post}
                            related={related}
                            articlePages={toInsightsPage(page).articlePages}
                            consultation={consultation}
                        />
                    </ContactFormTextProvider>
                );
            }}
        </PreviewPage>
    );
}

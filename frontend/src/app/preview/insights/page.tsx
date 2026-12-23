"use client";

import InsightsView from "@/app/insights/InsightsView";
import PreviewPage from "@/components/preview/PreviewPage";
import { INSIGHTS_PAGE_QUERY, toInsightsPage, type InsightsPageContent } from "@/lib/insightsPage";
import { toInsights, type SanityPost } from "@/lib/posts";
import { POSTS_QUERY } from "@/lib/queries";

type Drafts = { page: InsightsPageContent | null; posts: SanityPost[] };

export default function InsightsPreviewPage() {
    return (
        <PreviewPage<Drafts> queries={{ page: INSIGHTS_PAGE_QUERY, posts: POSTS_QUERY }}>
            {({ page, posts }) => (
                <InsightsView insights={toInsights(posts)} content={toInsightsPage(page)} />
            )}
        </PreviewPage>
    );
}

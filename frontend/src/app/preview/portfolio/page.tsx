"use client";

import PortfolioView, { type SanityProject } from "@/app/portfolio/PortfolioView";
import PreviewPage from "@/components/preview/PreviewPage";
import {
    PORTFOLIO_PAGE_QUERY,
    toPortfolioPage,
    type PortfolioPageContent,
} from "@/lib/portfolioPage";
import { PROJECTS_QUERY } from "@/lib/queries";

type Drafts = { page: PortfolioPageContent | null; projects: SanityProject[] };

export default function PortfolioPreviewPage() {
    return (
        <PreviewPage<Drafts> queries={{ page: PORTFOLIO_PAGE_QUERY, projects: PROJECTS_QUERY }}>
            {({ page, projects }) => (
                <PortfolioView content={toPortfolioPage(page)} projects={projects} />
            )}
        </PreviewPage>
    );
}

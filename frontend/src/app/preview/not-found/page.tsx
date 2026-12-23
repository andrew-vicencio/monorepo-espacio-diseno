"use client";

import NotFoundView from "@/app/NotFoundView";
import PreviewPage from "@/components/preview/PreviewPage";
import { NOT_FOUND_PAGE_QUERY, toNotFoundPage, type NotFoundPage } from "@/lib/notFoundPage";

type Drafts = { page: NotFoundPage | null };

export default function NotFoundPreviewPage() {
    return (
        <PreviewPage<Drafts> queries={{ page: NOT_FOUND_PAGE_QUERY }}>
            {({ page }) => <NotFoundView content={toNotFoundPage(page)} />}
        </PreviewPage>
    );
}

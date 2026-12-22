"use client";

import { useMemo } from "react";
import AboutView from "@/app/about-us/AboutView";
import { ABOUT_PAGE_QUERY, toAboutPage, type AboutPageContent } from "@/lib/aboutPage";
import { useQuery } from "@/lib/previewStore";

export default function AboutPreviewPage() {
    const { data } = useQuery<AboutPageContent | null>(ABOUT_PAGE_QUERY);

    // Undefined until Studio's first answer; null when the document doesn't exist.
    const content = useMemo(() => (data === undefined ? null : toAboutPage(data)), [data]);

    return content && <AboutView content={content} />;
}

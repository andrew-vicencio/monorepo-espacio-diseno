import type { Metadata } from "next";
import { getInsights } from "@/lib/posts";
import { getInsightsPage } from "@/lib/insightsPage";
import { pageMetadata } from "@/lib/seo";
import InsightsView from "./InsightsView";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getInsightsPage()).seo, "/insights");
}

export default async function InsightsPage() {
    const [insights, content] = await Promise.all([getInsights(), getInsightsPage()]);
    return <InsightsView insights={insights} content={content} />;
}

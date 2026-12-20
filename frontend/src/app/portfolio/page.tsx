import type { Metadata } from "next";
import PortfolioView from "./PortfolioView";
import { getProjects } from "@/lib/queries";
import { getPortfolioPage } from "@/lib/portfolioPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getPortfolioPage()).seo, "/portfolio");
}

export default async function PortfolioPage() {
    const [content, projects] = await Promise.all([getPortfolioPage(), getProjects()]);
    return <PortfolioView content={content} projects={projects} />;
}

import type { Metadata } from "next";
import AboutView from "./AboutView";
import { getAboutPage } from "@/lib/aboutPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getAboutPage()).seo, "/about-us");
}

export default async function AboutUsPage() {
    return <AboutView content={await getAboutPage()} />;
}

import type { Metadata } from "next";
import { getAboutPage } from "@/lib/aboutPage";
import { getCareersPage } from "@/lib/careersPage";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/siteSettings";
import CareersView from "./CareersView";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getCareersPage()).seo, "/careers");
}

export default async function CareersPage() {
    const [content, { values }, { email }] = await Promise.all([
        getCareersPage(),
        getAboutPage(),
        getSiteSettings(),
    ]);

    return <CareersView content={content} values={values} email={email} />;
}

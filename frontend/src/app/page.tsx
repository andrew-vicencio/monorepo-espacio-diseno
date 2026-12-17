import type { Metadata } from "next";
import HomeView from "./HomeView";
import { getClients, getProductCategories } from "@/lib/queries";
import { getSiteSettings } from "@/lib/siteSettings";
import { getHomePage } from "@/lib/homePage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getHomePage()).seo, "");
}

export default async function IndexPage() {
    const [content, clients, productCategories, { consultation }] = await Promise.all([
        getHomePage(),
        getClients(),
        getProductCategories(),
        getSiteSettings(),
    ]);

    return (
        <HomeView
            content={content}
            clients={clients}
            productCategories={productCategories}
            consultation={consultation}
        />
    );
}

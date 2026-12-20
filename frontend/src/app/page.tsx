import type { Metadata } from "next";
import HomeView from "./HomeView";
import { getClients, getProductCategories } from "@/lib/queries";
import { getSiteSettings } from "@/lib/siteSettings";
import { getHomePage } from "@/lib/homePage";
import { getTestimonials } from "@/lib/testimonials";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getHomePage()).seo, "");
}

export default async function IndexPage() {
    const [content, clients, productCategories, testimonials, { consultation }] = await Promise.all(
        [getHomePage(), getClients(), getProductCategories(), getTestimonials(), getSiteSettings()],
    );

    return (
        <HomeView
            content={content}
            clients={clients}
            productCategories={productCategories}
            testimonials={testimonials}
            consultation={consultation}
        />
    );
}

import type { Metadata } from "next";
import HomeView from "./HomeView";
import { getClients, getProductCategories } from "@/lib/queries";
import { getSiteSettings } from "@/lib/siteSettings";
import { getHomePage } from "@/lib/homePage";
import { getTestimonials } from "@/lib/testimonials";
import { pageMetadata } from "@/lib/seo";

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Espacio Diseño",
    alternateName: ["Espacio Diseno", "Espacio Diseño, Inc."],
    url: "https://espaciodiseno.com.ph/",
};

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getHomePage()).seo, "");
}

export default async function IndexPage() {
    const [content, clients, productCategories, testimonials, { consultation }] = await Promise.all(
        [getHomePage(), getClients(), getProductCategories(), getTestimonials(), getSiteSettings()],
    );

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
            <HomeView
                content={content}
                clients={clients}
                productCategories={productCategories}
                testimonials={testimonials}
                consultation={consultation}
            />
        </>
    );
}

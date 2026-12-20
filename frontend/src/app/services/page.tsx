import type { Metadata } from "next";
import ServicesView from "./ServicesView";
import { getServices } from "@/lib/queries";
import { getSiteSettings } from "@/lib/siteSettings";
import { getServicesPage } from "@/lib/servicesPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getServicesPage()).seo, "/services");
}

export default async function ServicesPage() {
    const [content, services, { consultation }] = await Promise.all([
        getServicesPage(),
        getServices(),
        getSiteSettings(),
    ]);

    return <ServicesView content={content} services={services} consultation={consultation} />;
}

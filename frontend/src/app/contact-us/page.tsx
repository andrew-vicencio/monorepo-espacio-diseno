import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/siteSettings";
import { getContactPage } from "@/lib/contactPage";
import { pageMetadata } from "@/lib/seo";
import ContactView from "./ContactView";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getContactPage()).seo, "/contact-us");
}

export default async function ContactPage() {
    const [{ addressLines, phone }, content] = await Promise.all([
        getSiteSettings(),
        getContactPage(),
    ]);

    return <ContactView content={content} addressLines={addressLines} phone={phone} />;
}

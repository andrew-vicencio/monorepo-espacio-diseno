"use client";

import ContactView from "@/app/contact-us/ContactView";
import { ContactFormTextProvider } from "@/components/General/contact-form/ContactFormText";
import PreviewPage from "@/components/preview/PreviewPage";
import { CONTACT_PAGE_QUERY, toContactPage, type ContactPageContent } from "@/lib/contactPage";
import { SITE_SETTINGS_QUERY, toSiteSettings, type SiteSettingsContent } from "@/lib/siteSettings";

type Drafts = { page: ContactPageContent | null; settings: SiteSettingsContent | null };

export default function ContactPreviewPage() {
    return (
        <PreviewPage<Drafts> queries={{ page: CONTACT_PAGE_QUERY, settings: SITE_SETTINGS_QUERY }}>
            {({ page, settings }) => {
                const { addressLines, phone, contactForm } = toSiteSettings(settings);

                return (
                    <ContactFormTextProvider text={contactForm}>
                        <ContactView
                            content={toContactPage(page)}
                            addressLines={addressLines}
                            phone={phone}
                        />
                    </ContactFormTextProvider>
                );
            }}
        </PreviewPage>
    );
}

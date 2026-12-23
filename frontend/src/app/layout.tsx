import type { Metadata } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { config } from "@fortawesome/fontawesome-svg-core";
import NavBar from "@/components/General/nav/navbar";
import Footer from "@/components/General/footer/footer";
import UpButton from "@/components/General/UpButton";
import { Toaster } from "@/components/ui/sonner";
import { ContactFormTextProvider } from "@/components/General/contact-form/ContactFormText";
import { getCategoryPages } from "@/lib/products";
import { OPEN_GRAPH_BASE } from "@/lib/seo";
import { getSiteSettings, type SiteSettings } from "@/lib/siteSettings";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "@/styles/global.css";

// Font Awesome's styles ship with the page, so icons aren't unsized until scripts run.
config.autoAddCss = false;

// Self-hosted at build time; exposed as CSS variables for the Tailwind font families.
const montserrat = Montserrat({
    subsets: ["latin"],
    style: ["normal", "italic"],
    display: "swap",
    variable: "--font-montserrat",
});

const sourceSans = Source_Sans_3({
    subsets: ["latin"],
    style: ["normal", "italic"],
    display: "swap",
    variable: "--font-source-sans",
});

export async function generateMetadata(): Promise<Metadata> {
    const { siteTitle, siteDescription, keywords, shareImage, siteIcon } = await getSiteSettings();

    return {
        metadataBase: new URL("https://espaciodiseno.com.ph"),
        title: {
            default: siteTitle,
            template: "%s | Espacio Diseño",
        },
        description: siteDescription,
        keywords,
        authors: [{ name: "Espacio Diseño, Inc." }],
        creator: "Espacio Diseño, Inc.",
        publisher: "Espacio Diseño, Inc.",
        icons: {
            icon: siteIcon.tab,
            apple: siteIcon.apple,
        },
        openGraph: {
            ...OPEN_GRAPH_BASE,
            title: siteTitle,
            description: siteDescription,
            images: [{ url: shareImage.src, width: 1200, height: 630, alt: shareImage.alt }],
        },
        twitter: {
            card: "summary_large_image",
            title: siteTitle,
            description: siteDescription,
            images: [shareImage.src],
        },
        alternates: {
            canonical: "https://espaciodiseno.com.ph",
        },
    };
}

const localBusinessJsonLd = ({
    addressLines,
    phone,
    email,
    socialLinks,
    shareImage,
    siteIcon,
}: SiteSettings) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://espaciodiseno.com.ph/#business",
    name: "Espacio Diseño, Inc.",
    alternateName: "Espacio Diseno",
    description:
        "A homegrown Filipino interior design and fit-out contractor specializing in corporate offices, commercial spaces, and retail environments across the Philippines.",
    url: "https://espaciodiseno.com.ph",
    logo: new URL(siteIcon.tab, "https://espaciodiseno.com.ph").href,
    image: new URL(shareImage.src, "https://espaciodiseno.com.ph").href,
    // Search engines want the country code: 0956… becomes +63956…
    telephone: phone.replace(/[^\d+]/g, "").replace(/^0/, "+63"),
    email,
    priceRange: "$$",
    address: {
        "@type": "PostalAddress",
        streetAddress: addressLines.join(" "),
        addressCountry: "PH",
        addressRegion: "Metro Manila",
    },
    areaServed: [
        { "@type": "Country", name: "Philippines" },
        { "@type": "City", name: "Manila" },
        { "@type": "City", name: "Makati" },
        { "@type": "City", name: "Mandaluyong" },
        { "@type": "City", name: "Taguig" },
        { "@type": "City", name: "Pasig" },
        { "@type": "City", name: "Quezon City" },
    ],
    knowsAbout: [
        "Interior Design",
        "Office Fit-Out",
        "Commercial Fit-Out",
        "Space Planning",
        "Office Furniture",
        "Corporate Office Design",
    ],
    sameAs: socialLinks.flatMap(({ url }) => url ?? []),
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const [settings, categories] = await Promise.all([getSiteSettings(), getCategoryPages()]);

    const { addressLines, phone, email, socialLinks, footerText, footerTagline, contactForm } =
        settings;

    const productLabels = Object.fromEntries(categories.map(({ slug, title }) => [slug, title]));

    return (
        // next-themes sets the theme class before React loads, which would otherwise warn.
        <html
            lang="en-PH"
            className={`${montserrat.variable} ${sourceSans.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(localBusinessJsonLd(settings)),
                    }}
                />
            </head>
            <body className="min-h-screen flex flex-col">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-black focus:px-5 focus:py-3 font-source-sans font-semibold text-white"
                >
                    Skip to content
                </a>
                <ThemeProvider attribute="class" disableTransitionOnChange>
                    <MotionConfig reducedMotion="user">
                        <NavBar productLabels={productLabels} />
                        {/* Grows on short pages so the footer stays at the bottom of the screen */}
                        <main id="main" tabIndex={-1} className="flex-1 scroll-mt-24 outline-none">
                            <ContactFormTextProvider text={contactForm}>
                                {children}
                            </ContactFormTextProvider>
                        </main>
                        <Footer
                            addressLines={addressLines}
                            phone={phone}
                            email={email}
                            socialLinks={socialLinks}
                            footerText={footerText}
                            footerTagline={footerTagline}
                        />
                        <UpButton />
                        {/* On phones it sits above the up button */}
                        <Toaster
                            position="bottom-right"
                            duration={8000}
                            closeButton
                            mobileOffset={{ bottom: 88 }}
                            style={{ fontFamily: "var(--font-source-sans)" }}
                        />
                    </MotionConfig>
                </ThemeProvider>
            </body>
        </html>
    );
}

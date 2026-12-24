import {
    defineDocuments,
    defineLocations,
    type DocumentLocation,
    type PresentationPluginOptions,
} from "sanity/presentation";

const siteUrl = process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000";

const home = { title: "Home page", href: "/preview/" };
const services = { title: "Services page", href: "/preview/services/" };
const portfolio = { title: "Portfolio page", href: "/preview/portfolio/" };
const products = { title: "Products page", href: "/preview/products/" };
const insights = { title: "Insights page", href: "/preview/insights/" };

// Page documents, and the preview page that shows each one.
const pages: Record<string, DocumentLocation> = {
    homePage: home,
    aboutPage: { title: "About page", href: "/preview/about-us/" },
    servicesPage: services,
    portfolioPage: portfolio,
    productsPage: products,
    insightsPage: insights,
    careersPage: { title: "Careers page", href: "/preview/careers/" },
    contactPage: { title: "Contact page", href: "/preview/contact-us/" },
    notFoundPage: { title: "Page not found", href: "/preview/not-found/" },
};

const article = (title: string, slug: string) => ({
    title: title || "Article",
    href: `/preview/insights/article/?slug=${slug}`,
});

const category = (title: string, slug: string) => ({
    title: title || "Category page",
    href: `/preview/products/category/?slug=${slug}`,
});

export const presentationOptions: PresentationPluginOptions = {
    title: "Preview",
    previewUrl: `${siteUrl}/preview/`,
    resolve: {
        mainDocuments: defineDocuments(
            Object.entries(pages).map(([type, { href }]) => ({
                route: href.replace(/\/$/, ""),
                type,
            })),
        ),
        locations: {
            ...Object.fromEntries(
                Object.entries(pages).map(([type, page]) => [type, { locations: [page] }]),
            ),
            siteSettings: {
                message: "Shown across the site. Menu and footer changes only show once published.",
                locations: [home, pages.contactPage],
            },
            client: { locations: [home] },
            testimonial: { locations: [home] },
            project: { locations: [portfolio] },
            post: defineLocations({
                select: { title: "title", slug: "slug.current" },
                resolve: (post) => ({
                    locations: post?.slug ? [article(post.title, post.slug), insights] : [insights],
                }),
            }),
            product: defineLocations({
                select: { title: "category.title", slug: "category.slug.current" },
                resolve: (doc) => ({
                    locations: doc?.slug ? [category(doc.title, doc.slug), products] : [products],
                }),
            }),
            productCategory: defineLocations({
                select: { title: "title", slug: "slug.current" },
                resolve: (doc) => ({
                    locations: doc?.slug
                        ? [category(doc.title, doc.slug), products, home]
                        : [products, home],
                }),
            }),
            productTag: { locations: [products] },
            service: defineLocations({
                select: { showOnHome: "showOnHome" },
                resolve: (service) => ({
                    locations: service?.showOnHome ? [services, home] : [services],
                }),
            }),
        },
    },
};

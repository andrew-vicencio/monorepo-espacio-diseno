import type { MetadataRoute } from "next";
import { getInsights } from "@/lib/posts";
import { getCategoryPages } from "@/lib/products";

export const dynamic = "force-static";

const BASE_URL = "https://espaciodiseno.com.ph";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: `${BASE_URL}/`,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/about-us/`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/services/`,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/portfolio/`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/products/`,
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/insights/`,
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/contact-us/`,
            changeFrequency: "yearly",
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/careers/`,
            changeFrequency: "monthly",
            priority: 0.5,
        },
    ];

    const postRoutes: MetadataRoute.Sitemap = (await getInsights()).map((post) => ({
        url: `${BASE_URL}/insights/${post.slug.current}/`,
        lastModified: new Date(post._updatedAt ?? post.publishedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const productCategoryRoutes: MetadataRoute.Sitemap = (await getCategoryPages()).map(
        ({ slug }) => ({
            url: `${BASE_URL}/products/${slug}/`,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        }),
    );

    return [...staticRoutes, ...postRoutes, ...productCategoryRoutes];
}

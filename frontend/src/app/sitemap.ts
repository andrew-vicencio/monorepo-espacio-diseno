import type { MetadataRoute } from "next";
import productsData from "@/data/products.json";
import type { ProductsByCategory } from "@/data/types";
import { getInsights } from "@/lib/posts";

export const dynamic = "force-static";

const BASE_URL = "https://espaciodiseno.com.ph";

const products = productsData as ProductsByCategory;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/about-us`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/services`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/portfolio`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/products`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/insights`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/contact-us`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/careers`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.5,
        },
    ];

    const postRoutes: MetadataRoute.Sitemap = (await getInsights()).map((post) => ({
        url: `${BASE_URL}/insights/${post.slug.current}`,
        lastModified: new Date(post._updatedAt ?? post.publishedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const productCategoryRoutes: MetadataRoute.Sitemap = Object.keys(products).map((category) => ({
        url: `${BASE_URL}/products/${category}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    return [...staticRoutes, ...postRoutes, ...productCategoryRoutes];
}

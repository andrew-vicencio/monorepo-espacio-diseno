import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findInsight, getInsights } from "@/lib/posts";
import { getSiteSettings } from "@/lib/siteSettings";
import { getInsightsPage } from "@/lib/insightsPage";
import { OPEN_GRAPH_BASE } from "@/lib/seo";
import ArticleView from "./ArticleView";

const SITE_URL = "https://espaciodiseno.com.ph";

interface InsightPageProps {
    params: Promise<{ insight: string }>;
}

// Pre-render one page per post slug at build time.
export async function generateStaticParams() {
    const posts = await getInsights();
    return posts.map((p) => ({ insight: p.slug.current }));
}

const getData = async (slug: string) => findInsight(await getInsights(), slug);

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
    const { insight } = await params;
    const { post } = await getData(insight);

    if (!post) {
        return { title: "Insights" };
    }

    const canonicalUrl = `${SITE_URL}/insights/${post.slug.current}`;

    return {
        title: post.title,
        description: post.excerpt,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            ...OPEN_GRAPH_BASE,
            title: post.title,
            description: post.excerpt,
            url: canonicalUrl,
            type: "article",
            publishedTime: post.publishedAt,
            modifiedTime: post._updatedAt,
            authors: ["Espacio Diseño"],
            images: [{ url: post.thumbnail, alt: post.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
            images: [post.thumbnail],
        },
    };
}

export default async function ArticlePage({ params }: InsightPageProps) {
    const { insight } = await params;
    const [{ post, related }, { consultation, siteIcon }, { articlePages }] = await Promise.all([
        getData(insight),
        getSiteSettings(),
        getInsightsPage(),
    ]);

    if (!post) notFound();

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: new URL(post.image, SITE_URL).href,
        datePublished: post.publishedAt,
        dateModified: post._updatedAt ?? post.publishedAt,
        author: {
            "@type": "Organization",
            name: "Espacio Diseño, Inc.",
            url: SITE_URL,
        },
        publisher: {
            "@type": "Organization",
            name: "Espacio Diseño, Inc.",
            url: SITE_URL,
            logo: {
                "@type": "ImageObject",
                url: new URL(siteIcon.tab, SITE_URL).href,
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE_URL}/insights/${post.slug.current}/`,
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <ArticleView
                post={post}
                related={related}
                articlePages={articlePages}
                consultation={consultation}
            />
        </>
    );
}

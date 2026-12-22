import type { Metadata } from "next";
import { bannerEnter } from "@/components/animations/animations";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getInsights } from "@/lib/posts";
import ArticleBody from "@/components/insights/ArticleBody";
import PostCard, { PostDate } from "@/components/insights/PostCard";
import CallToAction from "@/components/General/CTA/CallToAction";
import { getSiteSettings } from "@/lib/siteSettings";
import { getInsightsPage } from "@/lib/insightsPage";
import { OPEN_GRAPH_BASE } from "@/lib/seo";

const SITE_URL = "https://espaciodiseno.com.ph";
const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

interface InsightPageProps {
    params: Promise<{ insight: string }>;
}

// Pre-render one page per post slug at build time.
export async function generateStaticParams() {
    const posts = await getInsights();
    return posts.map((p) => ({ insight: p.slug.current }));
}

async function getData(slug: string) {
    const posts = await getInsights();
    const post = posts.find((p) => p.slug.current === slug) ?? null;
    const related = posts.filter((p) => p.slug.current !== slug).slice(0, 3);

    return { post, related };
}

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
    const [{ post, related }, { consultation }, { articlePages }] = await Promise.all([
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
                url: `${SITE_URL}/logo.png`,
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE_URL}/insights/${post.slug.current}`,
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <div>
                <article>
                    {/* Banner: the cover photo, darkened, with the title over it. */}
                    <header className="relative overflow-hidden">
                        <img
                            src={post.image}
                            alt=""
                            className="w-full h-[min(45vh,108vw)] min-h-[300px] object-cover"
                            style={{
                                filter: "brightness(0.6)",
                                objectPosition: post.imagePosition,
                            }}
                        />
                        <div
                            className={`absolute inset-0 flex flex-col items-start gap-4 pt-12 md:pt-20 ${pagePadding} ${bannerEnter}`}
                        >
                            <Link
                                href="/insights"
                                className="font-source-sans text-sm tracking-wide text-white/80 hover:text-white transition-colors"
                            >
                                <span aria-hidden>←</span> {articlePages.backLabel}
                            </Link>
                            <h1 className="max-w-4xl font-montserrat text-white text-3xl md:text-5xl tracking-tight leading-tight">
                                {post.title}
                            </h1>
                        </div>
                    </header>

                    <div className="article-grid py-12 lg:py-16">
                        <div className="flex flex-col gap-3 pb-8 border-b border-slate-200">
                            <PostDate date={post.publishedAt} />
                            {post.excerpt && (
                                <p className="font-montserrat text-xl font-light leading-relaxed text-espacio-black">
                                    {post.excerpt}
                                </p>
                            )}
                        </div>
                        <ArticleBody body={post.body} />
                    </div>
                </article>

                {related.length > 0 && (
                    <section
                        className={`flex flex-col gap-8 pb-16 lg:pb-24 ${pagePadding}`}
                        aria-labelledby="more-insights"
                    >
                        <h2
                            id="more-insights"
                            className="border-t border-slate-200 pt-12 font-montserrat text-2xl lg:text-3xl font-light"
                        >
                            {articlePages.relatedHeading}
                        </h2>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                            {related.map((article) => (
                                <li key={article._id}>
                                    <PostCard post={article} />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
            <CallToAction consultation={consultation} />
        </>
    );
}

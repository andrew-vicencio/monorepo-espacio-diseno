import React from "react";
import Link from "next/link";
import { bannerEnter } from "@/components/animations/animations";
import CallToAction from "@/components/General/CTA/CallToAction";
import ArticleBody from "@/components/insights/ArticleBody";
import PostCard, { PostDate } from "@/components/insights/PostCard";
import type { Post } from "@/data/types";
import type { InsightsPage } from "@/lib/insightsPage";
import type { Consultation } from "@/lib/siteSettings";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

type ArticleViewProps = {
    post: Post;
    related: Post[];
    articlePages: InsightsPage["articlePages"];
    consultation: Consultation;
};

const ArticleView = ({ post, related, articlePages, consultation }: ArticleViewProps) => (
    <>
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

export default ArticleView;

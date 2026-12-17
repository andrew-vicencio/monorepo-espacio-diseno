"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";
import type { Post } from "@/data/types";
import { formatDate } from "@/utils/utils";
import {
    FadeIn,
    revealViewport,
    SlideUp,
    StaggeredFadeIn,
} from "@/components/animations/animations";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

const postUrl = (post: Post) => `/insights/${post.slug.current}`;

// The title already names the link, so the photo stays decorative.
const PostImage = ({ post, className }: { post: Post; className: string }) => (
    <div className={clsx("overflow-hidden rounded-xl bg-light-grey/20", className)}>
        <img
            src={post.image}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
    </div>
);

const PostDate = ({ date }: { date: string }) => (
    <time dateTime={date} className="font-source-sans text-sm text-light-grey tracking-wide">
        {formatDate(date)}
    </time>
);

const InsightsView = ({ insights }: { insights: Post[] }) => {
    const [latest, ...rest] = [...insights].sort((a, b) =>
        b.publishedAt.localeCompare(a.publishedAt),
    );

    return (
        <>
            {/* Banner hero */}
            <div className="relative overflow-hidden">
                <img
                    className="w-full h-[40vh] min-h-[240px] object-cover object-[50%_75%]"
                    style={{ filter: "brightness(0.75)" }}
                    src="/images/CTA.jpg"
                    alt=""
                />
                <motion.div
                    className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        Insights
                    </h1>
                </motion.div>
            </div>

            <main className={`flex flex-col gap-12 lg:gap-16 py-12 lg:py-16 ${pagePadding}`}>
                {/* The newest post leads as a wide row. */}
                {latest && (
                    <motion.article
                        variants={FadeIn}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        <Link
                            href={postUrl(latest)}
                            className="group grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center"
                        >
                            <PostImage post={latest} className="aspect-[3/2]" />
                            <div className="flex flex-col gap-3">
                                <PostDate date={latest.publishedAt} />
                                <h2 className="font-montserrat text-2xl lg:text-3xl font-light leading-snug group-hover:text-espacio-red transition-colors">
                                    {latest.title}
                                </h2>
                                <p className="font-source-sans text-dark-grey leading-7 tracking-wide">
                                    {latest.excerpt}
                                </p>
                            </div>
                        </Link>
                    </motion.article>
                )}

                {rest.length > 0 && (
                    <motion.ul
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 border-t border-slate-200 pt-12 lg:pt-16"
                        variants={StaggeredFadeIn}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealViewport}
                    >
                        {rest.map((post) => (
                            <motion.li key={post._id} variants={SlideUp}>
                                <Link href={postUrl(post)} className="group flex flex-col gap-3">
                                    <PostImage post={post} className="aspect-[3/2] mb-1" />
                                    <PostDate date={post.publishedAt} />
                                    <h2 className="font-montserrat text-lg leading-snug group-hover:text-espacio-red transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="font-source-sans text-sm text-dark-grey leading-6 tracking-wide line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </Link>
                            </motion.li>
                        ))}
                    </motion.ul>
                )}
            </main>
        </>
    );
};

export default InsightsView;

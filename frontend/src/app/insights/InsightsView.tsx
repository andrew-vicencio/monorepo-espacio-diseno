"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/data/types";
import type { InsightsPage } from "@/lib/insightsPage";
import PostCard, { PostDate, PostImage, postUrl } from "@/components/insights/PostCard";
import {
    FadeIn,
    revealViewport,
    SlideUp,
    StaggeredFadeIn,
} from "@/components/animations/animations";

const pagePadding = "px-6 md:px-12 xl:px-24 2xl:px-36";

const InsightsView = ({ insights, content }: { insights: Post[]; content: InsightsPage }) => {
    const [latest, ...rest] = insights;

    return (
        <>
            {/* Banner hero */}
            <div className="relative overflow-hidden">
                <img
                    className="w-full h-[40vh] min-h-[240px] object-cover object-[50%_75%]"
                    style={{ filter: "brightness(0.75)", objectPosition: content.banner.position }}
                    src={content.banner.src}
                    alt=""
                />
                <motion.div
                    className={`absolute inset-0 pt-12 md:pt-20 ${pagePadding}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="font-montserrat text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {content.title}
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
                            <PostImage post={latest} />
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
                                <PostCard post={post} />
                            </motion.li>
                        ))}
                    </motion.ul>
                )}
            </main>
        </>
    );
};

export default InsightsView;

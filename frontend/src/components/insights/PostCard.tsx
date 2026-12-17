import React from "react";
import Link from "next/link";
import clsx from "clsx";
import type { Post } from "@/data/types";
import { formatDate } from "@/utils/utils";

export const postUrl = (post: Post) => `/insights/${post.slug.current}`;

// The title already names the link, so the photo stays decorative.
export const PostImage = ({ post, className }: { post: Post; className?: string }) => (
    <div className={clsx("overflow-hidden rounded-xl bg-light-grey/20 aspect-[3/2]", className)}>
        <img
            src={post.thumbnail}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
    </div>
);

export const PostDate = ({ date, className }: { date: string; className?: string }) => (
    <time
        dateTime={date}
        className={clsx("font-source-sans text-sm text-light-grey tracking-wide", className)}
    >
        {formatDate(date)}
    </time>
);

const PostCard = ({ post }: { post: Post }) => (
    <Link href={postUrl(post)} className="group flex flex-col gap-3">
        <PostImage post={post} className="mb-1" />
        <PostDate date={post.publishedAt} />
        <h3 className="font-montserrat text-lg leading-snug group-hover:text-espacio-red transition-colors">
            {post.title}
        </h3>
        <p className="font-source-sans text-sm text-dark-grey leading-6 tracking-wide line-clamp-3">
            {post.excerpt}
        </p>
    </Link>
);

export default PostCard;

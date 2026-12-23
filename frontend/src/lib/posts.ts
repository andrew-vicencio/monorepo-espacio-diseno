import type { SanityImageSource } from "@sanity/image-url";
import postsData from "@/data/posts.json";
import type { LocalPost, Post } from "@/data/types";
import { getPosts } from "@/lib/queries";
import { focusPosition, urlFor } from "@/lib/sanityImage";

const PLACEHOLDER_COVER = "/images/posts/placeholder.jpg";

export type SanityPost = Omit<Post, "image" | "thumbnail" | "body"> & {
    coverImage: SanityImageSource | null;
    body: Post["body"] | null;
};

const newestFirst = (a: Post, b: Post) => b.publishedAt.localeCompare(a.publishedAt);

// Every insight, newest first: from Sanity, else the local placeholder posts.
export function toInsights(posts: SanityPost[]): Post[] {
    if (posts.length === 0) {
        return (postsData as LocalPost[])
            .map((post) => ({ ...post, thumbnail: post.image }))
            .sort(newestFirst);
    }

    return posts.map(({ coverImage, body, ...post }) => {
        const imagePosition = focusPosition(coverImage);

        return {
            ...post,
            body: body ?? [],
            image: coverImage
                ? urlFor(coverImage).width(2000).fit("max").auto("format").url()
                : PLACEHOLDER_COVER,
            ...(imagePosition ? { imagePosition } : {}),
            // Sanity crops this around the focus point.
            thumbnail: coverImage
                ? urlFor(coverImage).width(1200).height(800).auto("format").url()
                : PLACEHOLDER_COVER,
        };
    });
}

export async function getInsights() {
    return toInsights((await getPosts()) ?? []);
}

// The article at an address, and the newest others to suggest under it.
export function findInsight(posts: Post[], slug: string | null) {
    const post = posts.find((p) => p.slug.current === slug) ?? null;
    const related = posts.filter((p) => p.slug.current !== slug).slice(0, 3);

    return { post, related };
}

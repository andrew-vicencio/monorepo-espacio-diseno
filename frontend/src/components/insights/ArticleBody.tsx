import React from "react";
import Link from "next/link";
import clsx from "clsx";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";
import type { Post } from "@/data/types";
import { urlFor } from "@/lib/sanityImage";

type Size = "column" | "wide" | "full";
type SanityImage = SanityImageSource & { alt?: string };

// Editors can add an image block without choosing a file.
const hasFile = (image?: SanityImage) => Boolean(image && "asset" in image && image.asset);

const sizeClass = (size?: Size) =>
    size === "full" ? "article-full" : size === "wide" ? "article-wide" : undefined;

const sizeWidth = (size?: Size) => (size === "full" ? 2400 : size === "wide" ? 1600 : 1100);

const imageUrl = (image: SanityImageSource, width: number, height?: number) => {
    const url = urlFor(image).width(width).auto("format");
    return (height ? url.height(height) : url.fit("max")).url();
};

// Site paths use client-side navigation; other addresses open in a new tab.
const SmartLink = ({
    href = "",
    className,
    children,
}: {
    href?: string;
    className?: string;
    children: React.ReactNode;
}) => {
    if (href.startsWith("/")) {
        return (
            <Link href={href} className={className}>
                {children}
            </Link>
        );
    }

    const external = href.startsWith("http");

    return (
        <a
            href={href}
            className={className}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
    );
};

const textClass = "font-source-sans text-dark-grey leading-8 tracking-wide";

const components: PortableTextComponents = {
    block: {
        normal: ({ children }) => <p className={textClass}>{children}</p>,
        h2: ({ children }) => (
            <h2 className="font-montserrat text-2xl lg:text-3xl font-light leading-snug text-espacio-black mt-6">
                {children}
            </h2>
        ),
        h3: ({ children }) => (
            <h3 className="font-montserrat text-xl leading-snug text-espacio-black mt-2">
                {children}
            </h3>
        ),
        blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-espacio-red pl-6 my-2 font-montserrat text-xl font-light italic leading-relaxed text-espacio-black">
                {children}
            </blockquote>
        ),
    },
    list: {
        bullet: ({ children }) => (
            <ul
                className={`${textClass} list-disc pl-6 flex flex-col gap-2 marker:text-espacio-red`}
            >
                {children}
            </ul>
        ),
        number: ({ children }) => (
            <ol
                className={`${textClass} list-decimal pl-6 flex flex-col gap-2 marker:text-espacio-red`}
            >
                {children}
            </ol>
        ),
    },
    marks: {
        link: ({ value, children }) => (
            <SmartLink
                href={value?.href}
                className="text-espacio-red underline underline-offset-4 decoration-espacio-red/40 hover:decoration-espacio-red"
            >
                {children}
            </SmartLink>
        ),
    },
    types: {
        imageBlock: ({ value }: { value: SanityImage & { caption?: string; size?: Size } }) =>
            hasFile(value) ? (
                <figure className={clsx("flex flex-col gap-3 my-2", sizeClass(value.size))}>
                    <img
                        src={imageUrl(value, sizeWidth(value.size))}
                        alt={value.alt ?? ""}
                        loading="lazy"
                        className={clsx("w-full", value.size !== "full" && "rounded-xl")}
                    />
                    {value.caption && (
                        <figcaption className="px-6 font-source-sans text-sm text-mid-grey text-center">
                            {value.caption}
                        </figcaption>
                    )}
                </figure>
            ) : null,
        galleryBlock: ({ value }: { value: { images?: SanityImage[]; size?: Size } }) => {
            const images = (value.images ?? []).filter(hasFile);
            if (images.length === 0) return null;

            return (
                <div
                    className={clsx(
                        "grid grid-cols-2 gap-3 my-2",
                        // Two or four photos pair up; other counts fill rows of three.
                        images.length % 2 !== 0 && "md:grid-cols-3",
                        sizeClass(value.size),
                    )}
                >
                    {images.map((image, i) => (
                        <img
                            key={i}
                            src={imageUrl(image, 800, 800)}
                            alt={image.alt ?? ""}
                            loading="lazy"
                            className="w-full aspect-square object-cover rounded-xl"
                        />
                    ))}
                </div>
            );
        },
        calloutBlock: ({ value }: { value: { title?: string; text?: string } }) => (
            <aside className="flex flex-col gap-2 my-2 rounded-xl border-l-4 border-espacio-green bg-iced-green px-6 py-5 lg:px-8 lg:py-6">
                {value.title && (
                    <p className="font-montserrat text-lg text-espacio-black">{value.title}</p>
                )}
                <p className="font-source-sans text-dark-grey leading-7 whitespace-pre-line">
                    {value.text}
                </p>
            </aside>
        ),
        imageTextBlock: ({
            value,
        }: {
            value: { image?: SanityImage; imageSide?: "left" | "right"; text?: Post["body"] };
        }) => (
            <div className="article-wide grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center my-2">
                {value.image && hasFile(value.image) && (
                    <img
                        src={imageUrl(value.image, 1000)}
                        alt={value.image.alt ?? ""}
                        loading="lazy"
                        className={clsx(
                            "w-full rounded-xl",
                            value.imageSide === "right" && "md:order-2",
                        )}
                    />
                )}
                <div className="flex flex-col gap-4">
                    <PortableText value={value.text ?? []} components={components} />
                </div>
            </div>
        ),
        buttonBlock: ({ value }: { value: { label?: string; href?: string } }) => (
            <div className="my-2">
                <SmartLink
                    href={value.href}
                    className="inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-background hover:text-espacio-red transition-colors duration-200"
                >
                    {value.label}
                </SmartLink>
            </div>
        ),
    },
};

// Renders straight into the parent .article-grid, so each block can pick its width.
const ArticleBody = ({ body }: { body: Post["body"] }) => (
    <PortableText value={body} components={components} />
);

export default ArticleBody;

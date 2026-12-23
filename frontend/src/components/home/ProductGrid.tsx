"use client";

import React, { useId } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { SanityImageSource } from "@sanity/image-url";
import { usePublicPathname } from "@/lib/previewPaths";
import { urlFor } from "@/lib/sanityImage";
import type { ProductsHeading } from "@/lib/homePage";
import { useColumnCount } from "@/utils/useColumnCount";
import { onTouch, revealFrom } from "@/components/animations/animations";

export type SanityProductCategory = {
    _id: string;
    title: string;
    slug: { current: string };
    image?: SanityImageSource & { alt?: string };
};

const staticCategories = [
    { title: "Desking", url: "/products/desking", image: "/images/Products/Desking.jpg" },
    { title: "Panels", url: "/products/panels", image: "/images/Products/Panels.jpg" },
    { title: "Seating", url: "/products/seating", image: "/images/Products/Seating.jpg" },
    { title: "Storage", url: "/products/storage", image: "/images/Products/Storage.jpeg" },
    { title: "Custom", url: "/products/custom", image: "/images/Products/Customization.jpg" },
];

interface ProductGridProps {
    heading: ProductsHeading;
    categories?: SanityProductCategory[];
    // Six-across tiles from xl, matching the product cards on the products page.
    compact?: boolean;
}

const ProductGrid = ({ heading, categories, compact = false }: ProductGridProps) => {
    // Matches the tile widths below: 2, then 3 from sm, then 5 from lg (6 from xl when compact).
    const columns = useColumnCount(
        compact ? { base: 2, sm: 3, lg: 5, xl: 6 } : { base: 2, sm: 3, lg: 5 },
    );

    const headingId = useId();

    // No link to all products when this is that page.
    const onAllProducts = usePublicPathname() === "/products";

    const items =
        categories && categories.length > 0
            ? categories.map((c) => ({
                  title: c.title,
                  url: `/products/${c.slug.current}`,
                  image: c.image
                      ? urlFor(c.image).width(400).height(400).format("webp").quality(80).url()
                      : "",
              }))
            : staticCategories;

    return (
        <section
            className="flex flex-col gap-10 px-6 md:px-12 xl:px-24 2xl:px-36"
            aria-labelledby={headingId}
        >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    {heading.eyebrow && (
                        <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold mb-2">
                            {heading.eyebrow}
                        </p>
                    )}
                    <h2
                        id={headingId}
                        className="font-montserrat font-light text-3xl md:text-4xl tracking-wide"
                    >
                        {heading.title}
                    </h2>
                </div>
                {!onAllProducts && (
                    <Link
                        href={heading.link.href}
                        className="font-source-sans text-sm font-semibold uppercase tracking-wider text-espacio-red hover:underline underline-offset-4 whitespace-nowrap"
                    >
                        {heading.link.label} <span aria-hidden>→</span>
                    </Link>
                )}
            </div>
            {/* Flex-wrap instead of grid so a short last row is centered */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                {items.map((item, i) => (
                    <motion.div
                        key={i}
                        className={`w-[calc((100%_-_1rem)/2)] sm:w-[calc((100%_-_2rem)/3)] md:w-[calc((100%_-_3rem)/3)] lg:w-[calc((100%_-_6rem)/5)] ${compact ? "xl:w-[calc((100%_-_7.5rem)/6)]" : ""}`}
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        whileHover={{ y: -4, transition: { duration: 0.15 } }}
                        transition={{
                            duration: onTouch ? 0.3 : 0.5,
                            ease: "easeOut",
                            delay: (i % columns) * 0.05,
                        }}
                        viewport={revealFrom(10)}
                    >
                        <Link
                            href={item.url}
                            className="block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white group"
                        >
                            <div className="relative overflow-hidden aspect-square">
                                {/* The title below names the tile, so the photo has no alt. */}
                                {item.image && (
                                    <img
                                        draggable="false"
                                        src={item.image}
                                        alt=""
                                        loading={i > 2 ? "lazy" : undefined}
                                        className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                                    />
                                )}
                            </div>
                            <div className="text-center py-4 px-2">
                                <h3 className="font-montserrat uppercase text-sm md:text-base font-medium tracking-wider">
                                    {item.title}
                                </h3>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;

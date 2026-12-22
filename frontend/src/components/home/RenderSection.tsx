"use client";

import React from "react";
import { motion } from "framer-motion";
import { onTouch, revealFrom } from "@/components/animations/animations";
import type { ResolvedImage } from "@/lib/sanityImage";

// Each image triggers itself, so rows reveal as they scroll into view.
const itemVariant = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: onTouch ? 0.3 : 0.5, ease: "easeOut" as const },
    },
};

const RenderSection = ({ images }: { images: ResolvedImage[] }) => {
    return (
        <div className="flex justify-center items-center overflow-hidden max-h-screen">
            <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 [mask-image:linear-gradient(rgba(0,0,0,0)_0%,#000_50%,rgba(0,0,0,0)_100%)] xl:[mask-image:linear-gradient(#000_0%,rgba(0,0,0,0)_100%)]">
                {images.map(({ src, alt }, i) => (
                    <motion.div
                        key={i}
                        className="mb-4 bg-espacio-red"
                        variants={itemVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={revealFrom(5, 10)}
                    >
                        <img src={src} alt={alt} className="opacity-95" loading="lazy" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default RenderSection;

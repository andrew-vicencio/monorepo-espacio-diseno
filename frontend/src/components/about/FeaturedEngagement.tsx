"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import type { PortableTextBlock } from "@portabletext/react";
import { FadeIn, revealViewport } from "@/components/animations/animations";
import PauseButton from "@/components/General/PauseButton";
import SimpleText from "@/components/General/SimpleText";

type FeaturedEngagementProps = {
    title: string;
    text: PortableTextBlock[];
    images: { src: string; alt: string; position?: string }[];
    // Photo on the left and text on the right, for alternating rows.
    reverse?: boolean;
};

const SLIDE_MS = 5000;

// Text beside a photo slideshow, with dots on the photo's outer edge.
const FeaturedEngagement = ({ title, text, images, reverse = false }: FeaturedEngagementProps) => {
    const [current, setCurrent] = useState(0);
    const [held, setHeld] = useState(false);
    const [stopped, setStopped] = useState(false);

    // Waits while the photo or dots are in use; the pause button stops it for good.
    const hold = {
        onMouseEnter: () => setHeld(true),
        onMouseLeave: () => setHeld(false),
        onFocus: () => setHeld(true),
        onBlur: () => setHeld(false),
    };

    // Moves on every few seconds, unless the visitor prefers less motion.
    useEffect(() => {
        if (images.length < 2 || held || stopped) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const timer = window.setInterval(
            () => setCurrent((i) => (i + 1) % images.length),
            SLIDE_MS,
        );

        return () => window.clearInterval(timer);
    }, [images.length, held, stopped]);

    return (
        <motion.section
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center px-6 md:px-12 xl:px-24 2xl:px-36 py-8 lg:py-10"
            aria-label={title}
            variants={FadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
        >
            <div className={clsx("flex flex-col gap-4", reverse && "lg:order-2 lg:text-right")}>
                <h3 className="text-2xl lg:text-3xl font-montserrat font-light leading-snug">
                    {title}
                </h3>
                <SimpleText
                    value={text}
                    className="font-source-sans tracking-wide leading-7 text-dark-grey"
                />
            </div>

            <div
                className={clsx(
                    "flex items-center gap-2",
                    reverse && "lg:order-1 flex-row-reverse",
                )}
            >
                <div
                    className="relative flex-1 aspect-[3/2] rounded-xl overflow-hidden shadow-md bg-light-grey/20"
                    {...hold}
                >
                    <AnimatePresence initial={false}>
                        <motion.img
                            key={images[current].src}
                            src={images[current].src}
                            alt={images[current].alt}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ objectPosition: images[current].position }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6 }}
                        />
                    </AnimatePresence>
                </div>

                {images.length > 1 && (
                    <div className="flex flex-col gap-2">
                        <div role="group" aria-label={`${title} photos`} {...hold}>
                            {images.map((image, i) => (
                                <button
                                    key={image.src}
                                    className="group flex w-6 h-6 items-center justify-center"
                                    aria-label={`Photo ${i + 1} of ${images.length}`}
                                    aria-current={i === current}
                                    onClick={() => setCurrent(i)}
                                >
                                    <span
                                        className={clsx(
                                            "w-2.5 h-2.5 rounded-full transition-colors",
                                            i === current
                                                ? "bg-espacio-red"
                                                : "bg-light-grey/50 group-hover:bg-light-grey",
                                        )}
                                    />
                                </button>
                            ))}
                        </div>
                        <PauseButton
                            paused={stopped}
                            onToggle={() => setStopped(!stopped)}
                            label={`${title} photos`}
                            className="w-6 h-6 text-xs"
                        />
                    </div>
                )}
            </div>
        </motion.section>
    );
};

export default FeaturedEngagement;

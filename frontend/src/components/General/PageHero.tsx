"use client";

import React from "react";
import { motion } from "framer-motion";

const textEnter =
    "animate-in fade-in slide-in-from-bottom-10 duration-500 ease-out motion-reduce:animate-none";

type PageHeroProps = {
    title: string;
    image: string;
    // Tailwind object-position class for the background, e.g. "object-bottom".
    imagePosition?: string;
    // The editor's focus point as a CSS position; overrides imagePosition.
    imageFocus?: string;
    children: React.ReactNode;
};

const PageHero = ({
    title,
    image,
    imagePosition = "object-center",
    imageFocus,
    children,
}: PageHeroProps) => (
    <section className="relative isolate overflow-hidden min-h-[min(75svh,180vw)] flex flex-col items-center justify-center text-center gap-5 py-16 md:py-20 lg:py-24 px-6 md:px-12 xl:px-24 2xl:px-36">
        <motion.img
            src={image}
            alt=""
            className={`absolute inset-0 -z-10 w-full h-full object-cover ${imagePosition}`}
            style={{ objectPosition: imageFocus }}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 -z-10 bg-black/60" />

        <h1
            className={`font-source-sans text-white uppercase tracking-[0.25em] text-sm md:text-base xl:text-lg font-normal ${textEnter}`}
        >
            {title}
        </h1>
        <div
            className={`font-source-sans text-white/85 text-sm lg:text-base xl:text-lg leading-7 xl:leading-8 tracking-wide flex flex-col gap-3 max-w-6xl delay-150 fill-mode-backwards ${textEnter}`}
        >
            {children}
        </div>
    </section>
);

export default PageHero;

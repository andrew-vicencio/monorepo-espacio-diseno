"use client";

import * as React from "react";
import "./styles.css";
import { motion } from "framer-motion";
import Link from "next/link";
import type { HomeHero } from "@/lib/homePage";

const HeroComponent = ({ hero }: { hero: HomeHero }) => {
    const { eyebrow, heading, text, primaryButton, secondaryButton, videoUrl } = hero;

    return (
        <div className="relative [--nav-h:72px] md:[--nav-h:88px] lg:[--nav-h:96px] -mt-[var(--nav-h)]">
            <div className="relative w-full h-svh overflow-hidden">
                <video loop autoPlay muted playsInline className="w-full h-full object-cover">
                    <source src={videoUrl} type="video/webm" />
                </video>

                {/* Dark gradient overlay for text contrast */}
                <div className="hero-scrim absolute inset-0" />

                {/* Hero content */}
                <motion.div
                    className="absolute inset-0 flex flex-col justify-end pb-12 px-6 md:px-12 xl:px-24 2xl:px-36 lg:pb-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
                >
                    <div className="max-w-2xl">
                        {eyebrow && (
                            <p className="font-source-sans text-espacio-green uppercase tracking-[0.25em] text-sm md:text-base font-semibold mb-3">
                                {eyebrow}
                            </p>
                        )}
                        <h1
                            className="font-montserrat text-white font-bold leading-tight mb-4"
                            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
                        >
                            {heading.split("\n").map((line, i) => (
                                <React.Fragment key={i}>
                                    {i > 0 && <br />}
                                    {line}
                                </React.Fragment>
                            ))}
                        </h1>
                        {text && (
                            <p
                                className="font-source-sans text-slate-200 font-light leading-relaxed mb-8"
                                style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)" }}
                            >
                                {text}
                            </p>
                        )}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href={primaryButton.href}
                                className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red rounded-md px-8 py-4 border-2 border-espacio-red hover:bg-white hover:text-espacio-red transition-colors duration-200"
                            >
                                {primaryButton.label}
                            </Link>
                            {secondaryButton && (
                                <Link
                                    href={secondaryButton.href}
                                    className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-white rounded-md px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-colors duration-200"
                                >
                                    {secondaryButton.label}
                                </Link>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroComponent;

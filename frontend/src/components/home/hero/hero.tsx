"use client";

import * as React from "react";
import "./styles.css";
import Link from "next/link";
import PauseButton from "@/components/General/PauseButton";
import type { HomeHero } from "@/lib/homePage";

const HeroComponent = ({ hero }: { hero: HomeHero }) => {
    const { eyebrow, heading, text, primaryButton, secondaryButton, videoUrl } = hero;

    const video = React.useRef<HTMLVideoElement>(null);
    const [paused, setPaused] = React.useState(true);

    // The video can start before the page's JavaScript, or be stopped by the phone's low power mode.
    React.useEffect(() => setPaused(video.current?.paused ?? true), []);

    const togglePlayback = () => {
        if (video.current?.paused) video.current.play().catch(() => {});
        else video.current?.pause();
    };

    return (
        <div className="relative [--nav-h:72px] md:[--nav-h:88px] lg:[--nav-h:96px] -mt-[var(--nav-h)]">
            <div className="relative w-full h-[min(100svh,240vw)] overflow-hidden">
                {/* Visitors who prefer less motion get the poster: the source's media skips the video. */}
                <video
                    ref={video}
                    loop
                    autoPlay
                    muted
                    playsInline
                    aria-hidden
                    poster="/images/hero-poster.webp"
                    onPlay={() => setPaused(false)}
                    onPause={() => setPaused(true)}
                    className="w-full h-full object-cover"
                >
                    <source
                        src={videoUrl}
                        type="video/webm"
                        media="(prefers-reduced-motion: no-preference)"
                    />
                </video>

                {/* Dark gradient overlay for text contrast */}
                <div className="hero-scrim absolute inset-0" />

                {/* Hero content */}
                <div className="absolute inset-0 flex flex-col justify-end pb-12 px-6 md:px-12 xl:px-24 2xl:px-36 lg:pb-20 animate-in fade-in slide-in-from-bottom-8 duration-500 ease-out motion-reduce:animate-none">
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
                                className="inline-block text-center font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red rounded-md px-8 py-4 border-2 border-espacio-red hover:bg-background hover:text-espacio-red transition-colors duration-200"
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
                </div>

                <PauseButton
                    paused={paused}
                    onToggle={togglePlayback}
                    label="background video"
                    className="absolute right-6 top-[calc(var(--nav-h)+1rem)] md:top-auto md:right-12 md:bottom-12 lg:bottom-20 xl:right-24 2xl:right-36 w-11 h-11 bg-background/90"
                />
            </div>
        </div>
    );
};

export default HeroComponent;
